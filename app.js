// create a basic nodejs server 
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Life is not hard');
})

app.listen(port, () => {
  console.log(`server is listening on port ${port}`)
}) 