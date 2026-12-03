import { Hono } from 'hono'
import { getConversationsListHandler } from '../routes'

export const conversationsListHandler = new Hono().get(
  '/conversations.list',
  getConversationsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
