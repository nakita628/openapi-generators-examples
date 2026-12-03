import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreatePayoutRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/payments/payouts',
    sValidator(
      'header',
      v.partial(
        v.object({
          'paypal-request-id': v.pipe(
            v.string(),
            v.regex(/^.*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
        }),
      ),
    ),
    sValidator('json', CreatePayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/payouts/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        total_required: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/payouts-item/:payout_item_id',
    sValidator(
      'param',
      v.object({
        payout_item_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(1),
          v.maxCodePoints(32),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/payouts-item/:payout_item_id/cancel',
    sValidator(
      'param',
      v.object({
        payout_item_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(1),
          v.maxCodePoints(32),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
