import { Hono } from 'hono'
import {
  apiKeysHandler,
  consumptionHistoryHandler,
  organizationsHandler,
  projectsHandler,
  regionsHandler,
  usersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiKeysHandler)
  .route('/', consumptionHistoryHandler)
  .route('/', organizationsHandler)
  .route('/', projectsHandler)
  .route('/', regionsHandler)
  .route('/', usersHandler)

export default app
