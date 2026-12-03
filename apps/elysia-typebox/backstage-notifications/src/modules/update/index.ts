import { Elysia, t } from 'elysia'
import {
  NotificationSchema,
  NotificationResponsePayloadSchema,
  NotificationSeveritySchema,
  UpdateNotificationsRequestSchema,
} from '../../components/schemas'
import { UpdateModel } from './model'

export const update = new Elysia()
  .model({
    Notification: NotificationSchema,
    NotificationResponsePayload: NotificationResponsePayloadSchema,
    NotificationSeverity: NotificationSeveritySchema,
    UpdateNotificationsRequest: UpdateNotificationsRequestSchema,
  })
  .post('/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateNotificationsRequest',
    response: { 200: UpdateModel.UpdateNotificationsLegacyResponse200, default: t.Void() },
    detail: {
      tags: [],
      description: 'Deprecated alias for `POST /notifications/update`.',
      operationId: 'UpdateNotificationsLegacy',
      security: [{}, { JWT: [] }],
    },
  })
