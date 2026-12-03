import { Hono } from 'hono'
import { rootHandler, listsHandler, namesHandler, swatchHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', listsHandler)
  .route('/', namesHandler)
  .route('/', swatchHandler)

export default app
