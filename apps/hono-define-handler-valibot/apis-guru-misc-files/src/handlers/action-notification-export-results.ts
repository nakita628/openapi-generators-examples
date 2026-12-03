import { Hono } from 'hono'
import { getActionNotificationExportResultsHandler } from '../routes'

export const actionNotificationExportResultsHandler = new Hono().get(
  '/action_notification_export_results',
  getActionNotificationExportResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
