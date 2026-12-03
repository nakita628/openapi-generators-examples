import { Elysia } from 'elysia'
import { NotificationsModel } from './model'

export const notifications = new Elysia().put('/notifications/mark-read.json', ({ body }) => { throw new Error('Not implemented') }, {
  body: NotificationsModel.markNotificationsAsReadBody,
  response: { 200: NotificationsModel.markNotificationsAsReadResponse200 },
  detail: {
    tags: ['Notifications'],
    summary: 'Mark notifications as read',
    operationId: 'markNotificationsAsRead',
  },
})
