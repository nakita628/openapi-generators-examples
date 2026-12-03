import { Hono } from 'hono'
import {
  getAiAgentsHandler,
  postAiAgentsHandler,
  getAiAgentsAgentIdHandler,
  putAiAgentsAgentIdHandler,
  deleteAiAgentsAgentIdHandler,
} from '../routes'

export const aiAgentsHandler = new Hono()
  .get(
    '/ai_agents',
    getAiAgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai_agents',
    postAiAgentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai_agents/:agent_id',
    getAiAgentsAgentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ai_agents/:agent_id',
    putAiAgentsAgentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ai_agents/:agent_id',
    deleteAiAgentsAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
