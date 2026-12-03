import { Hono } from 'hono'
import { authHandler, belegeHandler, exportHandler, registrierkassenHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', authHandler)
  .route('/', belegeHandler)
  .route('/', exportHandler)
  .route('/', registrierkassenHandler)

export default app
