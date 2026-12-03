import { Elysia, t } from 'elysia'
import { BaseAPIResponseSchema } from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({ BaseAPIResponse: BaseAPIResponseSchema })
  .post('/notifications/register', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.RegisterForLiveNotificationsQuery,
    body: NotificationsModel.RegisterForLiveNotificationsBody,
    response: { 200: t.Void(), 400: 'BaseAPIResponse', 401: t.Void() },
    detail: {
      tags: ['Internal'],
      summary: 'Register for notifications',
      operationId: 'RegisterForLiveNotifications',
    },
  })
