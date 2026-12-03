import { Hono } from 'hono'
import { apiHandler, healthzHandler, metricsHandler, readyHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', healthzHandler)
  .route('/', metricsHandler)
  .route('/', readyHandler)

export default app
