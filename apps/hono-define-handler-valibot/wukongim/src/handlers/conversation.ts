import { Hono } from 'hono'
import { postConversationListHandler, postConversationSyncHandler } from '../routes'

export const conversationHandler = new Hono()
  .post(
    '/conversation/list',
    postConversationListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversation/sync',
    postConversationSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
