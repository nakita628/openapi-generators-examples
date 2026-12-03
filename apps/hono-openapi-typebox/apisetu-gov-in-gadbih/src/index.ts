import { Hono } from 'hono'
import { ctcerHandler, ewcerHandler, incerHandler, rscerHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', ctcerHandler)
  .route('/', ewcerHandler)
  .route('/', incerHandler)
  .route('/', rscerHandler)

export default app
