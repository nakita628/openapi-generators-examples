import { Hono } from 'hono'
import { badgeHandler, convertHandler, statusHandler, validateHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', badgeHandler)
  .route('/', convertHandler)
  .route('/', statusHandler)
  .route('/', validateHandler)

export default app
