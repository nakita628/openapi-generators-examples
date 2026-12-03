import { Hono } from 'hono'
import {
  authHandler,
  configHandler,
  healthcheckHandler,
  repositoriesHandler,
  setupCommPrefsHandler,
  setupLakefsHandler,
  statisticsHandler,
  stsHandler,
  usageReportHandler,
  userHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', authHandler)
  .route('/', configHandler)
  .route('/', healthcheckHandler)
  .route('/', repositoriesHandler)
  .route('/', setupCommPrefsHandler)
  .route('/', setupLakefsHandler)
  .route('/', statisticsHandler)
  .route('/', stsHandler)
  .route('/', usageReportHandler)
  .route('/', userHandler)

export default app
