import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const workflowsUpdateStepHandler = new Hono().get(
  '/workflows.updateStep',
  tbValidator(
    'query',
    Type.Object({
      workflow_step_edit_id: Type.String(),
      inputs: Type.Optional(Type.String()),
      outputs: Type.Optional(Type.String()),
      step_name: Type.Optional(Type.String()),
      step_image_url: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
