import { Hono } from 'hono'
import { activitiesHandler, commentsHandler, peopleHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', activitiesHandler)
  .route('/', commentsHandler)
  .route('/', peopleHandler)

export default app
