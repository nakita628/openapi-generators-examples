import { Hono } from 'hono'
import { balanceHandler, validateHandler, validateBasicHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', balanceHandler)
  .route('/', validateHandler)
  .route('/', validateBasicHandler)

export default app
