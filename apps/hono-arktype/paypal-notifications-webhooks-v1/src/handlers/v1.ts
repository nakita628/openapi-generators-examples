import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'anchor_type?': "'APPLICATION' | 'ACCOUNT'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/webhooks', sValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/notifications/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: 'string' })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id/event-types',
    sValidator('param', type({ webhook_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .post('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    sValidator('param', type({ webhook_lookup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    sValidator('param', type({ webhook_lookup_id: 'string' })),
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
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start_time?': 'string',
        'end_time?': 'string',
        'transaction_id?': 'string',
        'event_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-events/:event_id',
    sValidator(
      'param',
      type({
        event_id: type('string')
          .and(/^[a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks-events/:event_id/resend',
    sValidator(
      'param',
      type({
        event_id: type('string')
          .and(/^[a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('json', EventResendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/simulate-event', sValidator('json', SimulateEventSchema), (c) => { throw new Error('Not implemented') })
