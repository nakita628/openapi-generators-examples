import { Hono } from 'hono'
import { alarmsHandler, detectorsHandler, inputsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', alarmsHandler)
  .route('/', detectorsHandler)
  .route('/', inputsHandler)

export default app
