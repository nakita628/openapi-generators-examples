import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workflowsStepFailedHandler = new Hono().get(
  '/workflows.stepFailed',
  sValidator('query', z.object({ workflow_step_execute_id: z.string(), error: z.string() })),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
