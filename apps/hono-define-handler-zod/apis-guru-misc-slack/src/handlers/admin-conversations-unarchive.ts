import { Hono } from 'hono'
import { postAdminConversationsUnarchiveHandler } from '../routes'

export const adminConversationsUnarchiveHandler = new Hono().post(
  '/admin.conversations.unarchive',
  postAdminConversationsUnarchiveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
