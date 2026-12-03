import { Hono } from 'hono'
import { convertHandler, fetchHandler, parseHandler, serpHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', convertHandler)
  .route('/', fetchHandler)
  .route('/', parseHandler)
  .route('/', serpHandler)

export default app
