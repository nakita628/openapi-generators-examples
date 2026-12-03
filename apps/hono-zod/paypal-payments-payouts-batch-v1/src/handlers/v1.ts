import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreatePayoutRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/payments/payouts',
    sValidator(
      'header',
      z.object({ 'paypal-request-id': z.string().regex(/^.*$/).min(1).max(1000).exactOptional() }),
    ),
    sValidator('json', CreatePayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/payouts/:id',
    sValidator('param', z.object({ id: z.string().regex(/^.*$/).min(1).max(1000) })),
    sValidator(
      'query',
      z.object({
        fields: z.string().regex(/^.*$/).min(1).max(1000).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        total_required: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/payouts-item/:payout_item_id',
    sValidator('param', z.object({ payout_item_id: z.string().regex(/^.*$/).min(1).max(32) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/payouts-item/:payout_item_id/cancel',
    sValidator('param', z.object({ payout_item_id: z.string().regex(/^.*$/).min(1).max(32) })),
    (c) => { throw new Error('Not implemented') },
  )
