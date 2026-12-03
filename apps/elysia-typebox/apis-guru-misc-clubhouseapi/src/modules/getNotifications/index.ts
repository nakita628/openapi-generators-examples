import { Elysia, t } from 'elysia'
import { GetNotificationsModel } from './model'

export const getNotifications = new Elysia().get('/get_notifications', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetNotificationsModel.getGet_notificationsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'get notifications (the bell icon)',
    operationId: 'getGet_notifications',
  },
})
