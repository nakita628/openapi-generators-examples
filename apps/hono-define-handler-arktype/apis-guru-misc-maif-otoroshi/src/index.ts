import { Hono } from 'hono'
import { apiHandler, healthHandler, linesHandler, newHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', healthHandler)
  .route('/', linesHandler)
  .route('/', newHandler)

export default app
