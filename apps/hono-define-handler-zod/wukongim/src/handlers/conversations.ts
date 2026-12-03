import { Hono } from 'hono'
import {
  postConversationsClearUnreadHandler,
  postConversationsSetUnreadHandler,
  postConversationsDeleteHandler,
  postConversationsActivateHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/clearUnread',
    postConversationsClearUnreadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/setUnread',
    postConversationsSetUnreadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/delete',
    postConversationsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/activate',
    postConversationsActivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
