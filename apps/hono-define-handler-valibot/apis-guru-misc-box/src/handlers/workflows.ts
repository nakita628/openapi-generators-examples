import { Hono } from 'hono'
import { getWorkflowsHandler, postWorkflowsWorkflowIdStartHandler } from '../routes'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    getWorkflowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows/:workflow_id/start',
    postWorkflowsWorkflowIdStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
