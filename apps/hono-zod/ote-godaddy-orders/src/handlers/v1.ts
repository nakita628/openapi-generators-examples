import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/orders',
    sValidator(
      'query',
      z.object({
        periodStart: z.string().exactOptional(),
        periodEnd: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        productGroupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        paymentProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parentOrderId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(25)
          .exactOptional(),
        sort: z
          .enum([
            'createdAt',
            '-createdAt',
            'orderId',
            '-orderId',
            'pricing.total',
            '-pricing.total',
          ])
          .default('-createdAt')
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-shopper-id': z.string().exactOptional(),
        'x-market-id': z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderId',
    sValidator('param', z.object({ orderId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-shopper-id': z.string().exactOptional(),
        'x-market-id': z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
