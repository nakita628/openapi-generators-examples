import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EventResendSchema,
  PatchRequestSchema,
  SimulateEventSchema,
  VerifyWebhookSignatureSchema,
  WebhookSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/notifications/webhooks',
    sValidator(
      'query',
      z.object({
        anchor_type: z.enum(['APPLICATION', 'ACCOUNT']).default('APPLICATION').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/webhooks', sValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string() })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id/event-types',
    sValidator('param', z.object({ webhook_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .post('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    sValidator('param', z.object({ webhook_lookup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    sValidator('param', z.object({ webhook_lookup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/verify-webhook-signature',
    sValidator('json', VerifyWebhookSignatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/notifications/webhooks-event-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks-events',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        start_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
        event_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-events/:event_id',
    sValidator(
      'param',
      z.object({
        event_id: z
          .string()
          .regex(/^[a-zA-Z0-9]+$/)
          .max(50),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks-events/:event_id/resend',
    sValidator(
      'param',
      z.object({
        event_id: z
          .string()
          .regex(/^[a-zA-Z0-9]+$/)
          .max(50),
      }),
    ),
    sValidator('json', EventResendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/simulate-event', sValidator('json', SimulateEventSchema), (c) => { throw new Error('Not implemented') })
