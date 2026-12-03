import { Hono } from 'hono'
import { getConversationsMembersHandler } from '../routes'

export const conversationsMembersHandler = new Hono().get(
  '/conversations.members',
  getConversationsMembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
