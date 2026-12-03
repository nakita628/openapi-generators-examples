import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AutomateWorkflowStartRequestSchema } from '../components'

export const automateWorkflowsHandler = new Hono()
  .get(
    '/automate_workflows',
    sValidator(
      'query',
      v.object({
        folder_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automate_workflows/:workflow_id/start',
    sValidator('param', v.object({ workflow_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', AutomateWorkflowStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
