import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateWebhookRequestSchema, UpdateWebhookRequestSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after: z.uuid().exactOptional(),
        before: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webhooks', sValidator('json', CreateWebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/webhooks/:webhook_id', sValidator('param', z.object({ webhook_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    sValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/signing-secret/rotate',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/events',
    sValidator('param', z.object({ webhook_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/events/:event_id',
    sValidator('param', z.object({ webhook_id: z.uuid(), event_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/events/:event_id/replay',
    sValidator('param', z.object({ webhook_id: z.uuid(), event_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/events/:event_id/attempts',
    sValidator('param', z.object({ webhook_id: z.uuid(), event_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
