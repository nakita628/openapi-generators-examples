import { Elysia } from 'elysia'
import {
  ErrorSchema,
  NotificationSubscriptionSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    Error: ErrorSchema,
    NotificationSubscription: NotificationSubscriptionSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/notifications/subscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationSubscription',
    response: { 200: 'OperationStatus', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Subscribe to push notifications',
      description: 'Subscribe to push notifications to receive project and platform notifications.',
      operationId: 'subscribeNotification',
    },
  })
  .post('/notifications/unsubscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationSubscription',
    response: { 200: 'OperationStatus', 400: 'Error', 404: 'Error' },
    detail: { tags: ['User'], operationId: 'unsubscribeNotification' },
  })
  .post('/:userId/notifications/subscribe', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.subscribeUserNotificationParams,
    body: 'NotificationSubscription',
    response: { 200: 'OperationStatus', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      operationId: 'subscribeUserNotification',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
  .post('/:userId/notifications/unsubscribe', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.unsubscribeUserNotificationParams,
    body: 'NotificationSubscription',
    response: { 200: 'OperationStatus', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      operationId: 'unsubscribeUserNotification',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
