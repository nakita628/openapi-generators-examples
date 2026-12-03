import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        anchor_type: Type.Optional(
          Type.Union([Type.Literal('APPLICATION'), Type.Literal('ACCOUNT')], {
            default: 'APPLICATION',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/webhooks', tbValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/notifications/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    tbValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id/event-types',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .post('/v1/notifications/webhooks-lookup', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    tbValidator('param', Type.Object({ webhook_lookup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    tbValidator('param', Type.Object({ webhook_lookup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/verify-webhook-signature',
    tbValidator('json', VerifyWebhookSignatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/notifications/webhooks-event-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/notifications/webhooks-events',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        transaction_id: Type.Optional(Type.String()),
        event_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-events/:event_id',
    tbValidator(
      'param',
      Type.Object({ event_id: Type.String({ pattern: '^[a-zA-Z0-9]+$', maxLength: 50 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks-events/:event_id/resend',
    tbValidator(
      'param',
      Type.Object({ event_id: Type.String({ pattern: '^[a-zA-Z0-9]+$', maxLength: 50 }) }),
    ),
    tbValidator('json', EventResendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/notifications/simulate-event', tbValidator('json', SimulateEventSchema), (c) => { throw new Error('Not implemented') })
