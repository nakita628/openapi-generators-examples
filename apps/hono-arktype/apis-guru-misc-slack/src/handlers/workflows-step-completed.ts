import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workflowsStepCompletedHandler = new Hono().get(
  '/workflows.stepCompleted',
  sValidator('query', type({ workflow_step_execute_id: 'string', 'outputs?': 'string' })),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
