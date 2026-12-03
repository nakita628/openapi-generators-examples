import { Hono } from 'hono'
import {
  alertsHandler,
  categoriesHandler,
  eventsHandler,
  prepaidHandler,
  scriptsHandler,
  subscriptionsHandler,
  teamsHandler,
  usersHandler,
  webhooksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', alertsHandler)
  .route('/', categoriesHandler)
  .route('/', eventsHandler)
  .route('/', prepaidHandler)
  .route('/', scriptsHandler)
  .route('/', subscriptionsHandler)
  .route('/', teamsHandler)
  .route('/', usersHandler)
  .route('/', webhooksHandler)

export default app
