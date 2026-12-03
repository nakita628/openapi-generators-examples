import { Elysia, t } from 'elysia'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .get('/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.getNotificationsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns a user\'s notifications.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of notifications.\n',
      operationId: 'getNotifications',
    },
  })
  .get('/notifications/unread', ({ query }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.getNotificationsUnreadQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns a user\'s unread notifications.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of notifications.\n',
      operationId: 'getNotificationsUnread',
    },
  })
