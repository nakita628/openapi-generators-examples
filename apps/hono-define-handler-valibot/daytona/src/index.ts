import { Hono } from 'hono'
import {
  adminHandler,
  apiKeysHandler,
  auditHandler,
  configHandler,
  dockerRegistryHandler,
  healthHandler,
  jobsHandler,
  objectStorageHandler,
  organizationsHandler,
  previewHandler,
  regionsHandler,
  runnersHandler,
  sandboxHandler,
  sharedRegionsHandler,
  snapshotsHandler,
  toolboxHandler,
  usersHandler,
  volumesHandler,
  webhooksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', apiKeysHandler)
  .route('/', auditHandler)
  .route('/', configHandler)
  .route('/', dockerRegistryHandler)
  .route('/', healthHandler)
  .route('/', jobsHandler)
  .route('/', objectStorageHandler)
  .route('/', organizationsHandler)
  .route('/', previewHandler)
  .route('/', regionsHandler)
  .route('/', runnersHandler)
  .route('/', sandboxHandler)
  .route('/', sharedRegionsHandler)
  .route('/', snapshotsHandler)
  .route('/', toolboxHandler)
  .route('/', usersHandler)
  .route('/', volumesHandler)
  .route('/', webhooksHandler)

export default app
