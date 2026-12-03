import { Hono } from 'hono'
import { postAdminConversationsDisconnectSharedHandler } from '../routes'

export const adminConversationsDisconnectSharedHandler = new Hono().post(
  '/admin.conversations.disconnectShared',
  postAdminConversationsDisconnectSharedHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
