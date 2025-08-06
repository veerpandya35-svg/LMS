import express from 'express'
import { updateRoleToEducator } from './educatorController.js'
import upload from '../configs/multer.js'
import { protectEducator } from '../middleware/authMiddleware.js'
import { addCourse, educatorDashboardData, getEducatorCourses, getEnrolledStudnetsData } from '../controllers/educatorController.js'

const educatorRouter=express.Router()

// add educator role
educatorRouter.get('/update-role',updateRoleToEducator)
educatorRouter.post('/add-course',upload.single('image'),protectEducator,addCourse)
educatorRouter.get('/courses',protectEducator,getEducatorCourses)
educatorRouter.get('/dashboard',protectEducator,educatorDashboardData)
educatorRouter.get('/enrolled-students',protectEducator,getEnrolledStudnetsData)

export default educatorRouter;