import { Hono } from 'hono'
import { postAdminConversationsArchiveHandler } from '../routes'

export const adminConversationsArchiveHandler = new Hono().post(
  '/admin.conversations.archive',
  postAdminConversationsArchiveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
