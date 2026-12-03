import { Hono } from 'hono'
import { postAdminConversationsCreateHandler } from '../routes'

export const adminConversationsCreateHandler = new Hono().post(
  '/admin.conversations.create',
  postAdminConversationsCreateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
