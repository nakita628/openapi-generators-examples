import { Hono } from 'hono'
import { getWorkflowsUpdateStepHandler } from '../routes'

export const workflowsUpdateStepHandler = new Hono().get(
  '/workflows.updateStep',
  getWorkflowsUpdateStepHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
