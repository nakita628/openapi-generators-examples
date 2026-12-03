import { Elysia, t } from 'elysia'
import {
  EntityRefSchema,
  ListNotificationsResponseSchema,
  NotificationSchema,
  NotificationPayloadSchema,
  NotificationRecipientsSchema,
  NotificationResponsePayloadSchema,
  NotificationSendOptionsSchema,
  NotificationSeveritySchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    EntityRef: EntityRefSchema,
    ListNotificationsResponse: ListNotificationsResponseSchema,
    Notification: NotificationSchema,
    NotificationPayload: NotificationPayloadSchema,
    NotificationRecipients: NotificationRecipientsSchema,
    NotificationResponsePayload: NotificationResponsePayloadSchema,
    NotificationSendOptions: NotificationSendOptionsSchema,
    NotificationSeverity: NotificationSeveritySchema,
  })
  .get('/', ({ query }) => { throw new Error('Not implemented') }, {
    query: RootModel.ListNotificationsLegacyQuery,
    response: { 200: 'ListNotificationsResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'Deprecated alias for `GET /notifications`.',
      operationId: 'ListNotificationsLegacy',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationSendOptions',
    response: { 200: RootModel.CreateNotificationsLegacyResponse200, default: t.Void() },
    detail: {
      tags: [],
      description: 'Deprecated alias for `POST /notifications`.',
      operationId: 'CreateNotificationsLegacy',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.GetNotificationLegacyParams,
    response: { 200: 'Notification', default: t.Void() },
    detail: {
      tags: [],
      description: 'Deprecated alias for `GET /notifications/{id}`.',
      operationId: 'GetNotificationLegacy',
      security: [{}, { JWT: [] }],
    },
  })
