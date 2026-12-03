import { Hono } from 'hono'
import {
  bulkHandler,
  childrenHandler,
  infoHandler,
  lookupHandler,
  parentsHandler,
  sessionHandler,
  statsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', bulkHandler)
  .route('/', childrenHandler)
  .route('/', infoHandler)
  .route('/', lookupHandler)
  .route('/', parentsHandler)
  .route('/', sessionHandler)
  .route('/', statsHandler)

export default app
