import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workflowsStepFailedHandler = new Hono().get(
  '/workflows.stepFailed',
  sValidator('query', type({ workflow_step_execute_id: 'string', error: 'string' })),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
