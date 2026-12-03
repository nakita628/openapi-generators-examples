import { Hono } from 'hono'
import { contentHandler, documentHandler, searchHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', contentHandler)
  .route('/', documentHandler)
  .route('/', searchHandler)

export default app
