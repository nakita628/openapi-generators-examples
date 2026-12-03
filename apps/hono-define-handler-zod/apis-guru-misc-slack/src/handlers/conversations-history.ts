import { Hono } from 'hono'
import { getConversationsHistoryHandler } from '../routes'

export const conversationsHistoryHandler = new Hono().get(
  '/conversations.history',
  getConversationsHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
