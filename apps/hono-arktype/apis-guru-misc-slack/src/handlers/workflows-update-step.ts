import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workflowsUpdateStepHandler = new Hono().get(
  '/workflows.updateStep',
  sValidator(
    'query',
    type({
      workflow_step_edit_id: 'string',
      'inputs?': 'string',
      'outputs?': 'string',
      'step_name?': 'string',
      'step_image_url?': 'string',
    }),
  ),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
