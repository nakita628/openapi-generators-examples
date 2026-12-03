import { Hono } from 'hono'
import {
  collectionsHandler,
  describeIndexStatsHandler,
  indexesHandler,
  queryHandler,
  vectorsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', collectionsHandler)
  .route('/', describeIndexStatsHandler)
  .route('/', indexesHandler)
  .route('/', queryHandler)
  .route('/', vectorsHandler)

export default app
