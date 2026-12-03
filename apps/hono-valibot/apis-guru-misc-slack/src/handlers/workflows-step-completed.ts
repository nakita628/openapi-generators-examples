import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workflowsStepCompletedHandler = new Hono().get(
  '/workflows.stepCompleted',
  sValidator(
    'query',
    v.object({ workflow_step_execute_id: v.string(), outputs: v.optional(v.string()) }),
  ),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
