import { Hono } from 'hono'
import {
  accountSettingsHandler,
  auditHandler,
  backupHandler,
  backupJobsHandler,
  backupVaultsHandler,
  copyJobsHandler,
  globalSettingsHandler,
  legalHoldsHandler,
  resourcesHandler,
  restoreJobsHandler,
  supportedResourceTypesHandler,
  tagsHandler,
  untagHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountSettingsHandler)
  .route('/', auditHandler)
  .route('/', backupHandler)
  .route('/', backupJobsHandler)
  .route('/', backupVaultsHandler)
  .route('/', copyJobsHandler)
  .route('/', globalSettingsHandler)
  .route('/', legalHoldsHandler)
  .route('/', resourcesHandler)
  .route('/', restoreJobsHandler)
  .route('/', supportedResourceTypesHandler)
  .route('/', tagsHandler)
  .route('/', untagHandler)

export default app
