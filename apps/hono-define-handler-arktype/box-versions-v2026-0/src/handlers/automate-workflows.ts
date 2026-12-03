import { Hono } from 'hono'
import { getAutomateWorkflowsHandler, postAutomateWorkflowsWorkflowIdStartHandler } from '../routes'

export const automateWorkflowsHandler = new Hono()
  .get(
    '/automate_workflows',
    getAutomateWorkflowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automate_workflows/:workflow_id/start',
    postAutomateWorkflowsWorkflowIdStartHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
