import { Hono } from 'hono'
import {
  rootHandler,
  courseMappingsHandler,
  coursesHandler,
  offeringsHandler,
  orgHandler,
  usersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', courseMappingsHandler)
  .route('/', coursesHandler)
  .route('/', offeringsHandler)
  .route('/', orgHandler)
  .route('/', usersHandler)

export default app
