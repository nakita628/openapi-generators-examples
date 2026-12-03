import { Hono } from 'hono'
import { estimatesHandler, historyHandler, meHandler, productsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', estimatesHandler)
  .route('/', historyHandler)
  .route('/', meHandler)
  .route('/', productsHandler)

export default app
