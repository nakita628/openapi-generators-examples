import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAutomationRequestSchema, PatchAutomationRequestSchema } from '../components'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    sValidator(
      'query',
      z.object({
        status: z.enum(['enabled', 'disabled']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/automations', sValidator('json', CreateAutomationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/automations/:automation_id',
    sValidator('param', z.object({ automation_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/:automation_id',
    sValidator('param', z.object({ automation_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automations/:automation_id',
    sValidator('param', z.object({ automation_id: z.uuid() })),
    sValidator('json', PatchAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/duplicate',
    sValidator('param', z.object({ automation_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/stop',
    sValidator('param', z.object({ automation_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id/runs',
    sValidator('param', z.object({ automation_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id/runs/:run_id',
    sValidator('param', z.object({ automation_id: z.uuid(), run_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/runs/:run_id/cancel',
    sValidator('param', z.object({ automation_id: z.uuid(), run_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
