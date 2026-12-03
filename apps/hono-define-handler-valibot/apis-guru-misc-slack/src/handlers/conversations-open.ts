import { Hono } from 'hono'
import { postConversationsOpenHandler } from '../routes'

export const conversationsOpenHandler = new Hono().post(
  '/conversations.open',
  postConversationsOpenHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
