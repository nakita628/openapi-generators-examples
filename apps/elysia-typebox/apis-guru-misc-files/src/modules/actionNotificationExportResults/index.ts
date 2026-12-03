import { Elysia, t } from 'elysia'
import { ActionNotificationExportResultEntitySchema } from '../../components/schemas'
import { ActionNotificationExportResultsModel } from './model'

export const actionNotificationExportResults = new Elysia()
  .model({ ActionNotificationExportResultEntity: ActionNotificationExportResultEntitySchema })
  .get('/action_notification_export_results', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionNotificationExportResultsModel.GetActionNotificationExportResultsQuery,
    response: {
      200: ActionNotificationExportResultsModel.GetActionNotificationExportResultsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['action_notification_export_results'],
      summary: 'List Action Notification Export Results',
      description: 'List Action Notification Export Results',
      operationId: 'GetActionNotificationExportResults',
    },
  })
