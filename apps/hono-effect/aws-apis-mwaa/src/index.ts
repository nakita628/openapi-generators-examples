import { Hono } from 'hono'
import {
  clitokenHandler,
  environmentsHandler,
  metricsHandler,
  tagsHandler,
  webtokenHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', clitokenHandler)
  .route('/', environmentsHandler)
  .route('/', metricsHandler)
  .route('/', tagsHandler)
  .route('/', webtokenHandler)

export default app
