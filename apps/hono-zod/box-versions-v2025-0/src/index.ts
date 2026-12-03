import { Hono } from 'hono'
import {
  archivesHandler,
  docgenBatchJobsHandler,
  docgenBatchesHandler,
  docgenJobsHandler,
  docgenTemplateJobsHandler,
  docgenTemplatesHandler,
  enterpriseConfigurationsHandler,
  enterpriseHubsHandler,
  externalUsersHandler,
  hubCollaborationsHandler,
  hubDocumentBlocksHandler,
  hubDocumentPagesHandler,
  hubItemsHandler,
  hubsHandler,
  shieldListsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', archivesHandler)
  .route('/', docgenBatchJobsHandler)
  .route('/', docgenBatchesHandler)
  .route('/', docgenJobsHandler)
  .route('/', docgenTemplateJobsHandler)
  .route('/', docgenTemplatesHandler)
  .route('/', enterpriseConfigurationsHandler)
  .route('/', enterpriseHubsHandler)
  .route('/', externalUsersHandler)
  .route('/', hubCollaborationsHandler)
  .route('/', hubDocumentBlocksHandler)
  .route('/', hubDocumentPagesHandler)
  .route('/', hubItemsHandler)
  .route('/', hubsHandler)
  .route('/', shieldListsHandler)

export default app
