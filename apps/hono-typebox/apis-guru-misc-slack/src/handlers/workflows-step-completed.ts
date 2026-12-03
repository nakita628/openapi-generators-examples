import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const workflowsStepCompletedHandler = new Hono().get(
  '/workflows.stepCompleted',
  tbValidator(
    'query',
    Type.Object({ workflow_step_execute_id: Type.String(), outputs: Type.Optional(Type.String()) }),
  ),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
