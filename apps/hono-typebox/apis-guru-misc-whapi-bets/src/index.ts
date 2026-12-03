import { Hono } from 'hono'
import {
  betHandler,
  betIdHandler,
  betslipsHandler,
  freebetsHandler,
  historyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', betHandler)
  .route('/', betslipsHandler)
  .route('/', freebetsHandler)
  .route('/', historyHandler)
  .route('/', betIdHandler)

export default app
