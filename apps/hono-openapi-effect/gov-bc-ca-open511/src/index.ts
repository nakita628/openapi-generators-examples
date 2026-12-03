import { Hono } from 'hono'
import {
  areasHandler,
  eventsHandler,
  jurisdictionHandler,
  jurisdictiongeographyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', areasHandler)
  .route('/', eventsHandler)
  .route('/', jurisdictionHandler)
  .route('/', jurisdictiongeographyHandler)

export default app
