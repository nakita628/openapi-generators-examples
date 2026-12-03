import { Elysia } from 'elysia'
import {
  ErrorSchema,
  NotificationSchema,
  NotificationsOutputBodySchema,
} from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({
    Error: ErrorSchema,
    Notification: NotificationSchema,
    NotificationsOutputBody: NotificationsOutputBodySchema,
  })
  .get('/notifications', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NotificationsOutputBody', default: 'Error' },
    detail: {
      tags: ['notifications'],
      summary: 'Get notifications',
      operationId: 'get-notifications',
    },
  })
