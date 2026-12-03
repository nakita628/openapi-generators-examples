import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workflowsStepCompletedHandler = new Hono().get(
  '/workflows.stepCompleted',
  sValidator(
    'query',
    z.object({ workflow_step_execute_id: z.string(), outputs: z.string().exactOptional() }),
  ),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
