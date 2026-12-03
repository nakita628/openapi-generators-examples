import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CurrencySchema, FeeUpdateInputSchema } from '../components'

export const feesHandler = new Hono()
  .get(
    '/fees',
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
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        event_transaction_id: z
          .string()
          .meta({ examples: ['et_12345678'] })
          .exactOptional(),
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        fee_type: z
          .enum(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment'])
          .meta({ examples: ['charge'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['bm_code'] })
          .exactOptional(),
        payment_status: z
          .enum(['pending', 'succeeded', 'failed', 'refunded'])
          .meta({ examples: ['succeeded'] })
          .exactOptional(),
        created_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        created_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        succeeded_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        succeeded_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        failed_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        failed_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        refunded_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        refunded_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fees/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fees/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator('json', FeeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fees/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
