import { Hono } from 'hono'
import { postConversationsJoinHandler } from '../routes'

export const conversationsJoinHandler = new Hono().post(
  '/conversations.join',
  postConversationsJoinHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
