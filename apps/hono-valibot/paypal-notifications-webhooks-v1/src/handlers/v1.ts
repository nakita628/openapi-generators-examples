import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({ anchor_type: v.optional(v.picklist(['APPLICATION', 'ACCOUNT']), 'APPLICATION') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/webhooks', sValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: v.string() })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id/event-types',
    sValidator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .post('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    sValidator('param', v.object({ webhook_lookup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    sValidator('param', v.object({ webhook_lookup_id: v.string() })),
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
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        start_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
        event_type: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-events/:event_id',
    sValidator(
      'param',
      v.object({ event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks-events/:event_id/resend',
    sValidator(
      'param',
      v.object({ event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('json', EventResendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/simulate-event', sValidator('json', SimulateEventSchema), (c) => { throw new Error('Not implemented') })
