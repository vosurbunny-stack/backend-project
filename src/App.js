const express = require('express');//to use express we do this
const app = express();//to create api or routes we use const app

// app.get("/", (req, res) => {
//   res.send("hii i am home page");
// });
// app.get("/about", (req, res) => {
//   res.send("hii i am about page");
// });

// app.get("/profile/:name/:id", (req, res) => {
//   res.send(`hii i am profile page of ${req.params.name} and my id is ${req.params.id}`);
// });

// Informational responses (100 – 199)
// Successful responses (200 – 299)
// Redirection messages (300 – 399)
// Client error responses (400 – 499)
// Server error responses (500 – 599)

app.use(express.json()); // to use JSON data we do this

const notes = []
// http://localhost:3000/notes
app.post("/notes", (req, res) => {
  notes.push(req.body);
  res.status(201).json({ message: "notes created successfully" });  
}); 

app.get("/notes", (req, res) => {
  res.status(200).json({
    message: "notes fetch successfully",
    data: notes
  });
});
app.delete("/notes/:index", (req, res) =>{
  const index = req.params.index;
  delete notes[index];
  res.status(200).json({
    message: "notes deleted successfully", 
  })
})

app.patch("/notes/:index", (req, res) => {
  const index = req.params.index;
  const des = req.body.description;
  notes[index].description = des;
  res.status(200).json({
    message: "notes updated successfully",
  })

})
module.exports = app; // to export app.js file we do this


