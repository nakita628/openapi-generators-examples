import { Hono } from 'hono'
import { postConversationsInviteHandler } from '../routes'

export const conversationsInviteHandler = new Hono().post(
  '/conversations.invite',
  postConversationsInviteHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
