import { Hono } from 'hono'
import { incerHandler, rmcerHandler, rscerHandler, sicrdHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', incerHandler)
  .route('/', rmcerHandler)
  .route('/', rscerHandler)
  .route('/', sicrdHandler)

export default app
