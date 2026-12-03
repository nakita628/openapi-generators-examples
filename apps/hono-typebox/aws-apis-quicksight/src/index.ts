import { Hono } from 'hono'
import { accountHandler, accountsHandler, resourcesHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', accountsHandler)
  .route('/', resourcesHandler)

export default app
