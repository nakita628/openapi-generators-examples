import { Hono } from 'hono'
import { getAdminConversationsSearchHandler } from '../routes'

export const adminConversationsSearchHandler = new Hono().get(
  '/admin.conversations.search',
  getAdminConversationsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
