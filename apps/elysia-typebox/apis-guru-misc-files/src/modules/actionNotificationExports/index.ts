import { Elysia, t } from 'elysia'
import { ActionNotificationExportEntitySchema } from '../../components/schemas'
import { ActionNotificationExportsModel } from './model'

export const actionNotificationExports = new Elysia()
  .model({ ActionNotificationExportEntity: ActionNotificationExportEntitySchema })
  .post('/action_notification_exports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ActionNotificationExportsModel.PostActionNotificationExportsBody,
    response: {
      201: 'ActionNotificationExportEntity',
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
      tags: ['action_notification_exports'],
      summary: 'Create Action Notification Export',
      description: 'Create Action Notification Export',
      operationId: 'PostActionNotificationExports',
    },
  })
  .get('/action_notification_exports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActionNotificationExportsModel.GetActionNotificationExportsIdParams,
    response: {
      200: 'ActionNotificationExportEntity',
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
      tags: ['action_notification_exports'],
      summary: 'Show Action Notification Export',
      description: 'Show Action Notification Export',
      operationId: 'GetActionNotificationExportsId',
    },
  })
