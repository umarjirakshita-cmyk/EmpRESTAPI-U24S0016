const express = require("express");
const app = express();
app.use(express.json());
let employees = [
    {
        id: 1,
        name: "Anand",
        department: "HR",
        salary: 25000
    },
    {
        id: 2,
        name: "Anu",
        department: "IT",
        salary: 20000
    }
];
//GET ALL employees
app.get("/employees", (req, resp) => {
    resp.json(employees);
});
//GET employee by id
app.get("/employees/:id", (req, resp) => {
    let eid = req.params.id;
    const e = employees.find((e) => {
        return e.id == eid;
    });
    if (e) {
        resp.json(e);
    } else {
        resp.status(404).json({
            "message": "Employee record not Found"
        });
    }
});
//POST create new employee
app.post("/employees", (req, resp) => {
    let id = req.body.id;
    let name = req.body.name;
    let department = req.body.department;
    let salary = req.body.salary;
    let e = {
        id: id,
        name: name,
        department: department,
        salary: salary
    };
    employees.push(e);
    resp.status(201).json({
        "message": "New employee created", "employee": e
    });
});
//PUT update Employee
app.put("/employees/:id", (req, resp) => {
    let eid = req.params.id;
    let index = employees.findIndex((e) => e.id == eid);
    if (index !== -1) {
        let name = req.body.name;
        let department = req.body.department;
        let salary = req.body.salary;

        let e = {
            id: Number(eid),
            name: name,
            department: department,
            salary: salary
        };
        employees[index] = e;
        resp.status(200).json({
            "message": "Employee record updated", "employee": e
        });

    } else {
        resp.status(404).json({
            "message": "Employee record not Found"
        });
    }
});
//DELETE employee
app.delete("/employees/:id", (req, resp) => {
    let eid = req.params.id;
    let e = employees.find((e) => {
        return e.id == eid;
    });
    if (e) {
        employees = employees.filter((e) => {
            return e.id != eid;
        });
        resp.status(200).json({
            "message": "Employee record not Found"
        });
    } else {
        resp.status(404).json({
            "message": "Employee record not Found"
        });
    }
});
app.listen(3000, () => {
    console.log("server started on port 3000");
});