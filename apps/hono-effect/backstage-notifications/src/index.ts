import { Hono } from 'hono'
import {
  rootHandler,
  idHandler,
  notificationsHandler,
  settingsHandler,
  statusHandler,
  topicsHandler,
  updateHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', notificationsHandler)
  .route('/', settingsHandler)
  .route('/', statusHandler)
  .route('/', topicsHandler)
  .route('/', updateHandler)
  .route('/', idHandler)

export default app
