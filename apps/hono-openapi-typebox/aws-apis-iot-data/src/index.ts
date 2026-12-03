import { Hono } from 'hono'
import { apiHandler, retainedMessageHandler, thingsHandler, topicsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', retainedMessageHandler)
  .route('/', thingsHandler)
  .route('/', topicsHandler)

export default app
