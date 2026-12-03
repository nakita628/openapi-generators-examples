import { Hono } from 'hono'
import {
  getConfigV1AgentsHandler,
  postConfigV1AgentsHandler,
  getConfigV1RumAgentsHandler,
} from '../routes'

export const configHandler = new Hono()
  .get(
    '/config/v1/agents',
    getConfigV1AgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/config/v1/agents',
    postConfigV1AgentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/v1/rum/agents',
    getConfigV1RumAgentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
