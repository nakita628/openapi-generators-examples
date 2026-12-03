import { Hono } from 'hono'
import { getAiAgentDefaultHandler } from '../routes'

export const aiAgentDefaultHandler = new Hono().get(
  '/ai_agent_default',
  getAiAgentDefaultHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
