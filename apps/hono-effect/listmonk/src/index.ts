import { Hono } from 'hono'
import {
  adminHandler,
  bouncesHandler,
  campaignsHandler,
  configHandler,
  dashboardHandler,
  healthHandler,
  importHandler,
  langHandler,
  listsHandler,
  logsHandler,
  maintenanceHandler,
  mediaHandler,
  publicHandler,
  settingsHandler,
  subscribersHandler,
  templatesHandler,
  txHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', bouncesHandler)
  .route('/', campaignsHandler)
  .route('/', configHandler)
  .route('/', dashboardHandler)
  .route('/', healthHandler)
  .route('/', importHandler)
  .route('/', langHandler)
  .route('/', listsHandler)
  .route('/', logsHandler)
  .route('/', maintenanceHandler)
  .route('/', mediaHandler)
  .route('/', publicHandler)
  .route('/', settingsHandler)
  .route('/', subscribersHandler)
  .route('/', templatesHandler)
  .route('/', txHandler)

export default app
