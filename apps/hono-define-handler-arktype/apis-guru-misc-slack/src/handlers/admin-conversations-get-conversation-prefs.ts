import { Hono } from 'hono'
import { getAdminConversationsGetConversationPrefsHandler } from '../routes'

export const adminConversationsGetConversationPrefsHandler = new Hono().get(
  '/admin.conversations.getConversationPrefs',
  getAdminConversationsGetConversationPrefsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
