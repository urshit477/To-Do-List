const express = require('express')
const app = express()
const port = 3000
const path = require('path')


app.set("view engine" , "ejs")
app.set("views" , path.join(__dirname , 'views'))


app.use(express.urlencoded());


app.use(express.static(path.join(__dirname, 'assets')))

const data = [
    {
        task: "buy clothes",
        description  : "By the t-shirt, patlung..!",
        dueDate : "12/5/26",
        dueTime : "12 AM",
        priority : "Medium",
    },
]

// app.get('/contact', (req, res) => {
//     return res.render('edit')
// })

app.get('/', (req , res)=>{
    return res.render('home', {data})
})

app.post('/addTask', (req , res)=>{
    console.log(req.body);

    data.push(req.body);

    return res.redirect('/')
    
})


app.get('/deleteData/:id' , (req , res)=>{
    let id = req.params.id

    data.splice(id ,1)

    return res.redirect('/');
})

app.get('/editData/:id', (req ,res)=>{
    // console.log(req.body)

    const id = req.params.id
    // console.log(id)
    
  
     let singleData = data[id];
     console.log(singleData)

    return res.render('edit' , {singleData,id})
})

app.post('/updateData/:id' , (req ,res)=>{
    let id = req.params.id

    data[id] = req.body

    return res.redirect('/')
})

app.listen(port, () => console.log(`Example app listening on port ${port}!`))