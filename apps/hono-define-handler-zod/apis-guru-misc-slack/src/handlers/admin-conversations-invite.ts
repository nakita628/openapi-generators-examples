import { Hono } from 'hono'
import { postAdminConversationsInviteHandler } from '../routes'

export const adminConversationsInviteHandler = new Hono().post(
  '/admin.conversations.invite',
  postAdminConversationsInviteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
