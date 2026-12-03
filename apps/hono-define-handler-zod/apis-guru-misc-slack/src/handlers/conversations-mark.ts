import { Hono } from 'hono'
import { postConversationsMarkHandler } from '../routes'

export const conversationsMarkHandler = new Hono().post(
  '/conversations.mark',
  postConversationsMarkHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
