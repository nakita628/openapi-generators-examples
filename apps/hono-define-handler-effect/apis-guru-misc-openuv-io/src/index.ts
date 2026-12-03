import { Hono } from 'hono'
import { forecastHandler, protectionHandler, uvHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', forecastHandler)
  .route('/', protectionHandler)
  .route('/', uvHandler)

export default app
