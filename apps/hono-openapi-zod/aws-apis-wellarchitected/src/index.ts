import { Hono } from 'hono'
import {
  consolidatedReportFormatHandler,
  globalSettingsHandler,
  importLensHandler,
  lensesHandler,
  notificationsHandler,
  shareInvitationsHandler,
  tagsHandler,
  workloadsHandler,
  workloadsSummariesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', consolidatedReportFormatHandler)
  .route('/', globalSettingsHandler)
  .route('/', importLensHandler)
  .route('/', lensesHandler)
  .route('/', notificationsHandler)
  .route('/', shareInvitationsHandler)
  .route('/', tagsHandler)
  .route('/', workloadsHandler)
  .route('/', workloadsSummariesHandler)

export default app
