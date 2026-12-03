import { Hono } from 'hono'
import { postAgentsServerSessionsSessionIdChatHandler } from '../routes'

export const agentsHandler = new Hono().post(
  '/agents/server/sessions/:session_id/chat',
  postAgentsServerSessionsSessionIdChatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
