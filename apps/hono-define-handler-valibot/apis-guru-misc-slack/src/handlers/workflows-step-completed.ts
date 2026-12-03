import { Hono } from 'hono'
import { getWorkflowsStepCompletedHandler } from '../routes'

export const workflowsStepCompletedHandler = new Hono().get(
  '/workflows.stepCompleted',
  getWorkflowsStepCompletedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
