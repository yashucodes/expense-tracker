const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB (will adjust later)
//mongoose.connect("mongodb://localhost:27017/expenseDB")
//.then(() => console.log("MongoDB connected"))
//.catch(err => console.log(err));

// test route
app.get("/", (req, res) => res.send("Backend running 🚀"));

app.listen(5000, () => console.log("Server running on port 5000"));
