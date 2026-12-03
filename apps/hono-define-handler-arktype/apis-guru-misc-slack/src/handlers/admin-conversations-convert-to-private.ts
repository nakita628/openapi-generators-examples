import { Hono } from 'hono'
import { postAdminConversationsConvertToPrivateHandler } from '../routes'

export const adminConversationsConvertToPrivateHandler = new Hono().post(
  '/admin.conversations.convertToPrivate',
  postAdminConversationsConvertToPrivateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
