import { Elysia } from 'elysia'
import { NotificationsJsonModel } from './model'

export const notificationsJson = new Elysia().get('/notifications.json', () => { throw new Error('Not implemented') }, {
  response: { 200: NotificationsJsonModel.getNotificationsResponse200 },
  detail: {
    tags: ['Notifications'],
    summary: 'Get the notifications that belong to the current user',
    operationId: 'getNotifications',
  },
})
