import { Hono } from 'hono'
import {
  btcerHandler,
  ctcerHandler,
  dmcerHandler,
  dpicrHandler,
  dtcerHandler,
  incerHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', btcerHandler)
  .route('/', ctcerHandler)
  .route('/', dmcerHandler)
  .route('/', dpicrHandler)
  .route('/', dtcerHandler)
  .route('/', incerHandler)

export default app
