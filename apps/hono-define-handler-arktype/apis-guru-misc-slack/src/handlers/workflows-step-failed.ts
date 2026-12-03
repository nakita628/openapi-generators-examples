import { Hono } from 'hono'
import { getWorkflowsStepFailedHandler } from '../routes'

export const workflowsStepFailedHandler = new Hono().get(
  '/workflows.stepFailed',
  getWorkflowsStepFailedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
