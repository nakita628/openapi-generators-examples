import { Elysia, t } from 'elysia'
import { NotificationSchema, NotificationTypeSchema } from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({ Notification: NotificationSchema, NotificationType: NotificationTypeSchema })
  .get('/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.getNotificationsQuery,
    response: { 200: NotificationsModel.getNotificationsResponse200 },
    detail: {
      tags: ['Notifications'],
      summary: 'Fetch a list of Notifications',
      description: 'Without params, it returns a list of Notifications the user has access to',
      operationId: 'getNotifications',
    },
  })
  .post('/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Notification',
    response: { 200: 'Notification' },
    detail: {
      tags: ['Notifications'],
      summary: 'Create a Notification',
      operationId: 'postNotifications',
    },
  })
  .post('/notifications/test', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Send test notification to current user via Email and SMS',
      operationId: 'postNotificationsTest',
    },
  })
  .get('/notifications/types', () => { throw new Error('Not implemented') }, {
    response: { 200: NotificationsModel.getNotificationsTypesResponse200 },
    detail: {
      tags: ['Notifications'],
      summary: 'Fetch a list of available Notification types',
      operationId: 'getNotificationsTypes',
    },
  })
  .put('/notifications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.putNotificationsByIdParams,
    body: 'Notification',
    response: { 200: 'Notification' },
    detail: {
      tags: ['Notifications'],
      summary: 'Update a Notification',
      operationId: 'putNotificationsById',
    },
  })
  .delete('/notifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.deleteNotificationsByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Delete a Notification',
      operationId: 'deleteNotificationsById',
    },
  })
