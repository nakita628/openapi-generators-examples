import { Hono } from 'hono'
import {
  getOperatorAutopilotConfigurationHandler,
  putOperatorAutopilotConfigurationHandler,
  getOperatorAutopilotHealthHandler,
  getOperatorRaftConfigurationHandler,
  deleteOperatorRaftPeerHandler,
  getOperatorSchedulerConfigurationHandler,
  postOperatorSchedulerConfigurationHandler,
} from '../routes'

export const operatorHandler = new Hono()
  .get(
    '/operator/autopilot/configuration',
    getOperatorAutopilotConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/operator/autopilot/configuration',
    putOperatorAutopilotConfigurationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/operator/autopilot/health',
    getOperatorAutopilotHealthHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/operator/raft/configuration',
    getOperatorRaftConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/operator/raft/peer',
    deleteOperatorRaftPeerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/operator/scheduler/configuration',
    getOperatorSchedulerConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/operator/scheduler/configuration',
    postOperatorSchedulerConfigurationHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
