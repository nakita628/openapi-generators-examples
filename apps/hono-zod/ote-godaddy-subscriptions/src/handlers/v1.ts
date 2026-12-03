import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubscriptionUpdateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/subscriptions',
    sValidator(
      'query',
      z.object({
        productGroupKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includes: z.union([z.literal('addons'), z.literal('relations')]).exactOptional(),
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
            z.number().int().min(1).max(2000),
          )
          .default(25)
          .exactOptional(),
        sort: z.enum(['expiresAt', '-expiresAt']).default('-expiresAt').exactOptional(),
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
    '/v1/subscriptions/productGroups',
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
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-shopper-id': z.string().exactOptional(),
        'x-market-id': z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('header', z.object({ 'x-shopper-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('json', SubscriptionUpdateSchema),
    sValidator(
      'form',
      z.object({
        paymentProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Unique identifier of the payment profile you want to be used for automatic renewal',
          })
          .exactOptional(),
        renewAuto: z
          .stringbool()
          .meta({ description: 'Whether or not you want the Subscription renew automatically' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
