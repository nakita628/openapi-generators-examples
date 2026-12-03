import { Hono } from 'hono'
import { conversationsHandler, legsHandler, usersHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', conversationsHandler)
  .route('/', legsHandler)
  .route('/', usersHandler)

export default app
