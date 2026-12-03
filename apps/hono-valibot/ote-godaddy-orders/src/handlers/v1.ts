import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/orders',
    sValidator(
      'query',
      v.object({
        periodStart: v.optional(v.string()),
        periodEnd: v.optional(v.string()),
        domain: v.optional(v.string()),
        productGroupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        paymentProfileId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parentOrderId: v.optional(v.string()),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(
          v.picklist([
            'createdAt',
            '-createdAt',
            'orderId',
            '-orderId',
            'pricing.total',
            '-pricing.total',
          ]),
          '-createdAt',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-shopper-id': v.optional(v.string()),
        'x-market-id': v.optional(v.string(), 'en-US'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderId',
    sValidator('param', v.object({ orderId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-shopper-id': v.optional(v.string()),
        'x-market-id': v.optional(v.string(), 'en-US'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
