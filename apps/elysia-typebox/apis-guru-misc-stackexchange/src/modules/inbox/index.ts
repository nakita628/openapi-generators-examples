import { Elysia, t } from 'elysia'
import { InboxModel } from './model'

export const inbox = new Elysia()
  .get('/inbox', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboxModel.getInboxQuery,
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
        'Returns a user\'s inbox.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of inbox items.\n',
      operationId: 'getInbox',
    },
  })
  .get('/inbox/unread', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboxModel.getInboxUnreadQuery,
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
        'Returns the unread items in a user\'s inbox.\n \nThis method requires an access_token, with a scope containing "read_inbox".\n \nThis method returns a list of inbox items.\n',
      operationId: 'getInboxUnread',
    },
  })
