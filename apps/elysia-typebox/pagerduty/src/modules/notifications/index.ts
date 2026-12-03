import { Elysia } from 'elysia'
import {
  NotificationSchema,
  PaginationSchema,
  ReferenceSchema,
  UserReferenceSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    Notification: NotificationSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    UserReference: UserReferenceSchema,
  })
  .get('/notifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.listNotificationsQuery,
    headers: NotificationsModel.listNotificationsHeaders,
    response: {
      200: NotificationsModel.listNotificationsResponse200,
      400: NotificationsModel.listNotificationsResponse400,
      401: NotificationsModel.listNotificationsResponse401,
      403: NotificationsModel.listNotificationsResponse403,
      429: NotificationsModel.listNotificationsResponse429,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List notifications',
      description:
        'List notifications for a given time range, optionally filtered by type (sms_notification, email_notification, phone_notification, or push_notification).\n\nA Notification is created when an Incident is triggered or escalated.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#notifications)\n\nScoped OAuth requires: `users:notifications.read`\n',
      operationId: 'listNotifications',
    },
  })
