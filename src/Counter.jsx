import {useState} from "react";
function Counter(){
//eaach hook is a function
const [count,setCount]=useState(0);//sate,function modify state
     //val fun
//function to omodify sttae
const  increment=()=>{
setCount(count+1);
};
const decrement=()=>{
setCount(count-1);
};
const reset=(value)=>{
setCount(value)
}
return (
<div className="text-centre p-4 border text-center">
<h1 className="text-2xl">count:{count}</h1>
<button className="px-6 py-2 bg-red-500" onClick={increment}>+</button>
<button className="px-6 py-2 bg-green-400" onClick={decrement}>-</button>
<button className="px-6 py-2 bg-blue-400" onClick={()=>reset(0)}>-</button>
</div>)}
export default Counter;