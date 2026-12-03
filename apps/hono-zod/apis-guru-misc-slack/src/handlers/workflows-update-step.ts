import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workflowsUpdateStepHandler = new Hono().get(
  '/workflows.updateStep',
  sValidator(
    'query',
    z.object({
      workflow_step_edit_id: z.string(),
      inputs: z.string().exactOptional(),
      outputs: z.string().exactOptional(),
      step_name: z.string().exactOptional(),
      step_image_url: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
