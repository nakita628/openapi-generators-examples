import { Hono } from 'hono'
import { generateHandler, getHandler, validateHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', generateHandler)
  .route('/', getHandler)
  .route('/', validateHandler)

export default app
