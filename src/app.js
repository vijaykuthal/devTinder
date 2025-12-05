const express = require("express")
const app = express()
app.use("/test", (req, res) => {
    res.send("reqhhhhhqqqqqqqqqqqqqqqqqqqqqq")
})
app.listen(7777, () => { console.log("server is runing") })