import { Hono } from 'hono'
import {
  getAgentRunsHandler,
  postAgentRunsHandler,
  getAgentRunsIdHandler,
  deleteAgentRunsIdHandler,
  postAgentRunsIdCancelHandler,
  postAgentRunsIdStopHandler,
  getAgentRunsIdEventsHandler,
} from '../routes'

export const agentHandler = new Hono()
  .get(
    '/agent/runs',
    getAgentRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent/runs',
    postAgentRunsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent/runs/:id',
    getAgentRunsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/agent/runs/:id',
    deleteAgentRunsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent/runs/:id/cancel',
    postAgentRunsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agent/runs/:id/stop',
    postAgentRunsIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agent/runs/:id/events',
    getAgentRunsIdEventsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
