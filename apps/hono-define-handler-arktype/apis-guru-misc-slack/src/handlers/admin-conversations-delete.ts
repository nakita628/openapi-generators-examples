import { Hono } from 'hono'
import { postAdminConversationsDeleteHandler } from '../routes'

export const adminConversationsDeleteHandler = new Hono().post(
  '/admin.conversations.delete',
  postAdminConversationsDeleteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
