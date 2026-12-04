import { Hono } from 'hono'
import {
  reportHandler,
  settingsHandler,
  subscriptionsHandler,
  subscriptionsGroupHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', reportHandler)
  .route('/', settingsHandler)
  .route('/', subscriptionsHandler)
  .route('/', subscriptionsGroupHandler)

export default app
