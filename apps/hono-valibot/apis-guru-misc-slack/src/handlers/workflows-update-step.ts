import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workflowsUpdateStepHandler = new Hono().get(
  '/workflows.updateStep',
  sValidator(
    'query',
    v.object({
      workflow_step_edit_id: v.string(),
      inputs: v.optional(v.string()),
      outputs: v.optional(v.string()),
      step_name: v.optional(v.string()),
      step_image_url: v.optional(v.string()),
    }),
  ),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
