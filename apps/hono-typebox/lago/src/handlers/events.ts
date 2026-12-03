import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  EventInputSchema,
  EventBatchInputSchema,
  EventEstimateFeesInputSchema,
  EventEstimateInstantFeesInputSchema,
  EventBatchEstimateInstantFeesInputSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        external_subscription_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: Type.Optional(Type.String({ examples: ['event-123'] })),
        timestamp_from_started_at: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        timestamp_from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-08-08T00:00:00Z'] }),
        ),
        timestamp_to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2022-08-08T00:00:00Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events', tbValidator('json', EventInputSchema), (c) => { throw new Error('Not implemented') })
  .post('/events/batch', tbValidator('json', EventBatchInputSchema), (c) => { throw new Error('Not implemented') })
  .post('/events/estimate_fees', tbValidator('json', EventEstimateFeesInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/events/estimate_instant_fees',
    tbValidator('json', EventEstimateInstantFeesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/batch_estimate_instant_fees',
    tbValidator('json', EventBatchEstimateInstantFeesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:transaction_id',
    tbValidator(
      'param',
      Type.Object({ transaction_id: Type.String({ examples: ['transaction_1234567890'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
