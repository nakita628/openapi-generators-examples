import { Hono } from 'hono'
import { indexPhpHandler, ocsHandler, statusPhpHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', indexPhpHandler)
  .route('/', ocsHandler)
  .route('/', statusPhpHandler)

export default app
