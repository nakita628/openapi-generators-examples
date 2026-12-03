import { Hono } from 'hono'
import {
  contactsHandler,
  districtAdminsHandler,
  districtsHandler,
  schoolAdminsHandler,
  schoolsHandler,
  sectionsHandler,
  studentsHandler,
  teachersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', contactsHandler)
  .route('/', districtAdminsHandler)
  .route('/', districtsHandler)
  .route('/', schoolAdminsHandler)
  .route('/', schoolsHandler)
  .route('/', sectionsHandler)
  .route('/', studentsHandler)
  .route('/', teachersHandler)

export default app
