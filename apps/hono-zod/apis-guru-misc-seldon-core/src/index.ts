import { Hono } from 'hono'
import {
  aggregateHandler,
  predictHandler,
  routeHandler,
  sendFeedbackHandler,
  transformInputHandler,
  transformOutputHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', aggregateHandler)
  .route('/', predictHandler)
  .route('/', routeHandler)
  .route('/', sendFeedbackHandler)
  .route('/', transformInputHandler)
  .route('/', transformOutputHandler)

export default app
