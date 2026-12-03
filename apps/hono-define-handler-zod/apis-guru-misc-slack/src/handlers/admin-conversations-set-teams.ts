import { Hono } from 'hono'
import { postAdminConversationsSetTeamsHandler } from '../routes'

export const adminConversationsSetTeamsHandler = new Hono().post(
  '/admin.conversations.setTeams',
  postAdminConversationsSetTeamsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
