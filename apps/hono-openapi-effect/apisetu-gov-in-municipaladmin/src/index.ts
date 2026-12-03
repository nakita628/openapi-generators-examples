import { Hono } from 'hono'
import { kecerHandler, tapcnHandler, tdlcsHandler, ugdcnHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', kecerHandler)
  .route('/', tapcnHandler)
  .route('/', tdlcsHandler)
  .route('/', ugdcnHandler)

export default app
