import { Hono } from 'hono'
import {
  meHandler,
  projectHandler,
  projectsHandler,
  recentBuildsHandler,
  userHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', meHandler)
  .route('/', projectHandler)
  .route('/', projectsHandler)
  .route('/', recentBuildsHandler)
  .route('/', userHandler)

export default app
