import { Hono } from 'hono'
import {
  catalogsHandler,
  credentialsHandler,
  deltaHandler,
  externalLocationsHandler,
  functionsHandler,
  metastoreSummaryHandler,
  modelsHandler,
  permissionsHandler,
  schemasHandler,
  stagingTablesHandler,
  tablesHandler,
  temporaryModelVersionCredentialsHandler,
  temporaryPathCredentialsHandler,
  temporaryTableCredentialsHandler,
  temporaryVolumeCredentialsHandler,
  volumesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', catalogsHandler)
  .route('/', credentialsHandler)
  .route('/', deltaHandler)
  .route('/', externalLocationsHandler)
  .route('/', functionsHandler)
  .route('/', metastoreSummaryHandler)
  .route('/', modelsHandler)
  .route('/', permissionsHandler)
  .route('/', schemasHandler)
  .route('/', stagingTablesHandler)
  .route('/', tablesHandler)
  .route('/', temporaryModelVersionCredentialsHandler)
  .route('/', temporaryPathCredentialsHandler)
  .route('/', temporaryTableCredentialsHandler)
  .route('/', temporaryVolumeCredentialsHandler)
  .route('/', volumesHandler)

export default app
