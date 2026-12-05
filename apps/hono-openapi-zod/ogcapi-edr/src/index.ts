import { Hono } from 'hono'
import { rootHandler, collectionsHandler, conformanceHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', collectionsHandler)
  .route('/', conformanceHandler)

export default app
