import { Hono } from 'hono'
import { postAdminConversationsRenameHandler } from '../routes'

export const adminConversationsRenameHandler = new Hono().post(
  '/admin.conversations.rename',
  postAdminConversationsRenameHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
