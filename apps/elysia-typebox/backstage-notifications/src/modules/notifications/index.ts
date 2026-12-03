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
  UpdateNotificationsRequestSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    EntityRef: EntityRefSchema,
    ListNotificationsResponse: ListNotificationsResponseSchema,
    Notification: NotificationSchema,
    NotificationPayload: NotificationPayloadSchema,
    NotificationRecipients: NotificationRecipientsSchema,
    NotificationResponsePayload: NotificationResponsePayloadSchema,
    NotificationSendOptions: NotificationSendOptionsSchema,
    NotificationSeverity: NotificationSeveritySchema,
    UpdateNotificationsRequest: UpdateNotificationsRequestSchema,
  })
  .get('/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.ListNotificationsQuery,
    response: { 200: 'ListNotificationsResponse', default: t.Void() },
    detail: {
      tags: [],
      description: 'List notifications for the current user.',
      operationId: 'ListNotifications',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationSendOptions',
    response: { 200: NotificationsModel.CreateNotificationsResponse200, default: t.Void() },
    detail: {
      tags: [],
      description: 'Send a notification to one or more recipients (service credentials required).',
      operationId: 'CreateNotifications',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/notifications/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateNotificationsRequest',
    response: { 200: NotificationsModel.UpdateNotificationsResponse200, default: t.Void() },
    detail: {
      tags: [],
      description: 'Mark notifications as read/unread or saved/unsaved.',
      operationId: 'UpdateNotifications',
      security: [{}, { JWT: [] }],
    },
  })
  .get('/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.GetNotificationParams,
    response: { 200: 'Notification', default: t.Void() },
    detail: {
      tags: [],
      description: 'Get a single notification by id for the current user.',
      operationId: 'GetNotification',
      security: [{}, { JWT: [] }],
    },
  })
