import { Hono } from 'hono'
import {
  chcerHandler,
  dmcerHandler,
  dpcerHandler,
  incerHandler,
  rscerHandler,
  shcerHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', chcerHandler)
  .route('/', dmcerHandler)
  .route('/', dpcerHandler)
  .route('/', incerHandler)
  .route('/', rscerHandler)
  .route('/', shcerHandler)

export default app
