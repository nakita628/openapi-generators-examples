import { Hono } from 'hono'
import { getConversationsRepliesHandler } from '../routes'

export const conversationsRepliesHandler = new Hono().get(
  '/conversations.replies',
  getConversationsRepliesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
