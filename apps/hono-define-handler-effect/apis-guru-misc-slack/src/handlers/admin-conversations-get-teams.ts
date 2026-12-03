import { Hono } from 'hono'
import { getAdminConversationsGetTeamsHandler } from '../routes'

export const adminConversationsGetTeamsHandler = new Hono().get(
  '/admin.conversations.getTeams',
  getAdminConversationsGetTeamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
