import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const workflowsStepFailedHandler = new Hono().get(
  '/workflows.stepFailed',
  tbValidator(
    'query',
    Type.Object({ workflow_step_execute_id: Type.String(), error: Type.String() }),
  ),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
