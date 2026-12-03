import { Hono } from 'hono'
import {
  getAgentStatusInstanceIdHandler,
  putAgentStatusInstanceIdHandler,
  getAgentStatusInstanceIdAgentStatusIdHandler,
  postAgentStatusInstanceIdAgentStatusIdHandler,
} from '../routes'

export const agentStatusHandler = new Hono()
  .get(
    '/agent-status/:InstanceId',
    getAgentStatusInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/agent-status/:InstanceId',
    putAgentStatusInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent-status/:InstanceId/:AgentStatusId',
    getAgentStatusInstanceIdAgentStatusIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent-status/:InstanceId/:AgentStatusId',
    postAgentStatusInstanceIdAgentStatusIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
