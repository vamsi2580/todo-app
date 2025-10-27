const express = require("express");
const mysql = require("mysql2");

// Create MySQL connection
const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",       // your MySQL username
  password: "Krishna2580.,@",       // your MySQL password
  database: "todo_app"
});

// Connect
db.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL database!");
});

const path = require("path");
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");  // Set EJS as templating engine
app.set("views", path.join(__dirname, "views")); // Views folder


// Middleware to parse form data (from POST requests)
app.use(express.urlencoded({ extended: true }));

// Middleware to serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Basic route
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "public", "index.html"));
// });

// app.get("/", (req, res) => {
//   db.query("SELECT * FROM todos", (err, results) => {
//     if (err) throw err;

//     let todoListHTML = results.map(todo => `<li>${todo.task}</li>`).join("");

//     res.send(`
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <meta charset="UTF-8">
//           <title>Todo App</title>
//           <link rel="stylesheet" href="/style.css">
//         </head>
//         <body>
//           <h1>My Todo List</h1>
//           <form action="/add" method="POST">
//             <input type="text" name="todo" placeholder="Enter todo" required>
//             <button>Add</button>
//           </form>
//           <ul>
//             ${todoListHTML}
//           </ul>
//         </body>
//       </html>
//     `);
//   });
// });

app.get("http://localhost:3000/", (req, res) => {
  db.query("SELECT * FROM todos", (err, results) => {
    if (err) throw err;
    res.render("index", { todos: results }); // Inject todos into template
  });
});



const todos = []; // in-memory array to store todos

app.post("/add", (req, res) => {
  const todoItem = req.body.todo;
  if (todoItem) {
    const query = "INSERT INTO todos (task) VALUES (?)";
    db.query(query, [todoItem], (err, result) => {
      if (err) throw err;
      res.redirect("/");
    });
  } else {
    res.redirect("/");
  }
});

app.post("/delete/:id", (req, res) => {
  const todoId = req.params.id; // get the id from the URL
  const query = "DELETE FROM todos WHERE id = ?";
  db.query(query, [todoId], (err, result) => {
    if (err) throw err;
    res.redirect("/"); // reload homepage after deletion
  });
});




// Start server
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
