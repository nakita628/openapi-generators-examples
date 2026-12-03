import { Hono } from 'hono'
import { appkeyHandler, authenticationHandler, authkeyHandler, kkidHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', appkeyHandler)
  .route('/', authenticationHandler)
  .route('/', authkeyHandler)
  .route('/', kkidHandler)

export default app
