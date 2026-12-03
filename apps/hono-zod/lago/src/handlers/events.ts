import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        code: z
          .string()
          .meta({ examples: ['event-123'] })
          .exactOptional(),
        timestamp_from_started_at: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        timestamp_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-08-08T00:00:00Z'] })
          .exactOptional(),
        timestamp_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-08-08T00:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events', sValidator('json', EventInputSchema), (c) => { throw new Error('Not implemented') })
  .post('/events/batch', sValidator('json', EventBatchInputSchema), (c) => { throw new Error('Not implemented') })
  .post('/events/estimate_fees', sValidator('json', EventEstimateFeesInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/events/estimate_instant_fees',
    sValidator('json', EventEstimateInstantFeesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/batch_estimate_instant_fees',
    sValidator('json', EventBatchEstimateInstantFeesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:transaction_id',
    sValidator(
      'param',
      z.object({ transaction_id: z.string().meta({ examples: ['transaction_1234567890'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
