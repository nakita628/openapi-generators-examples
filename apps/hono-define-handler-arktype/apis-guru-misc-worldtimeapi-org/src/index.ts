import { Hono } from 'hono'
import { ipHandler, ipTxtHandler, timezoneHandler, timezoneTxtHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', ipHandler)
  .route('/', ipTxtHandler)
  .route('/', timezoneHandler)
  .route('/', timezoneTxtHandler)

export default app
