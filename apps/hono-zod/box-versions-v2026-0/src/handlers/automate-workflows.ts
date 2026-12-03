import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AutomateWorkflowStartRequestSchema } from '../components'

export const automateWorkflowsHandler = new Hono()
  .get(
    '/automate_workflows',
    sValidator(
      'query',
      z.object({
        folder_id: z.string(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        marker: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automate_workflows/:workflow_id/start',
    sValidator('param', z.object({ workflow_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', AutomateWorkflowStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
