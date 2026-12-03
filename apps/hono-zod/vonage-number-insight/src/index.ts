import { Hono } from 'hono'
import { advancedHandler, basicHandler, standardHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', advancedHandler)
  .route('/', basicHandler)
  .route('/', standardHandler)

export default app
