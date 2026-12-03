import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SubscriptionUpdateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/subscriptions',
    sValidator(
      'query',
      v.object({
        productGroupKeys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includes: v.optional(v.union([v.literal('addons'), v.literal('relations')])),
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
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(v.picklist(['expiresAt', '-expiresAt']), '-expiresAt'),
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
    '/v1/subscriptions/productGroups',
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
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-shopper-id': v.optional(v.string()),
        'x-market-id': v.optional(v.string(), 'en-US'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-shopper-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', v.object({ subscriptionId: v.string() })),
    sValidator('json', SubscriptionUpdateSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          paymentProfileId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Unique identifier of the payment profile you want to be used for automatic renewal',
            ),
          ),
          renewAuto: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether or not you want the Subscription renew automatically'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
