import { Hono } from 'hono'
import {
  adminHandler,
  adminAdminAccountIdHandler,
  administratorHandler,
  allowListsHandler,
  automatedDiscoveryHandler,
  classificationExportConfigurationHandler,
  classificationScopesHandler,
  customDataIdentifiersHandler,
  datasourcesHandler,
  findingsHandler,
  findingsPublicationConfigurationHandler,
  findingsfiltersHandler,
  invitationsHandler,
  jobsHandler,
  macieHandler,
  managedDataIdentifiersHandler,
  masterHandler,
  membersHandler,
  resourceProfilesHandler,
  resourceProfilesResourceArnHandler,
  revealConfigurationHandler,
  tagsHandler,
  templatesHandler,
  usageHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', adminAdminAccountIdHandler)
  .route('/', administratorHandler)
  .route('/', allowListsHandler)
  .route('/', automatedDiscoveryHandler)
  .route('/', classificationExportConfigurationHandler)
  .route('/', classificationScopesHandler)
  .route('/', customDataIdentifiersHandler)
  .route('/', datasourcesHandler)
  .route('/', findingsHandler)
  .route('/', findingsPublicationConfigurationHandler)
  .route('/', findingsfiltersHandler)
  .route('/', invitationsHandler)
  .route('/', jobsHandler)
  .route('/', macieHandler)
  .route('/', managedDataIdentifiersHandler)
  .route('/', masterHandler)
  .route('/', membersHandler)
  .route('/', resourceProfilesHandler)
  .route('/', resourceProfilesResourceArnHandler)
  .route('/', revealConfigurationHandler)
  .route('/', tagsHandler)
  .route('/', templatesHandler)
  .route('/', usageHandler)

export default app
