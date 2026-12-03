import { Hono } from 'hono'
import { accountHandler, improveHandler, removebgHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', improveHandler)
  .route('/', removebgHandler)

export default app
