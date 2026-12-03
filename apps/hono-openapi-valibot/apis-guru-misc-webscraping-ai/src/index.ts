import { Hono } from 'hono'
import { accountHandler, htmlHandler, selectedHandler, selectedMultipleHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', htmlHandler)
  .route('/', selectedHandler)
  .route('/', selectedMultipleHandler)

export default app
