import { Hono } from 'hono'
import { getAgentsAgentGidHandler } from '../routes'

export const agentsHandler = new Hono().get(
  '/agents/:agent_gid',
  getAgentsAgentGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
