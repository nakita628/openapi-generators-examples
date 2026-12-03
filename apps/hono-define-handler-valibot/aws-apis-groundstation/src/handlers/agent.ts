import { Hono } from 'hono'
import {
  getAgentAgentIdConfigurationHandler,
  postAgentHandler,
  putAgentAgentIdHandler,
} from '../routes'

export const agentHandler = new Hono()
  .get(
    '/agent/:agentId/configuration',
    getAgentAgentIdConfigurationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent',
    postAgentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/agent/:agentId',
    putAgentAgentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
