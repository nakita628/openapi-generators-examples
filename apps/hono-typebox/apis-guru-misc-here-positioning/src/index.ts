import { Hono } from 'hono'
import { healthHandler, locateHandler, versionHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', healthHandler)
  .route('/', locateHandler)
  .route('/', versionHandler)

export default app
