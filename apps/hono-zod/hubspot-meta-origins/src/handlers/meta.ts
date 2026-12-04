import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WebhookSubscriptionRequestSchema } from '../components'

export const metaHandler = new Hono()
  .get(
    '/meta/network-origins/2026-09/ip-ranges',
    sValidator(
      'query',
      z.object({
        direction: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['INGRESS', 'EGRESS']).meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        service: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'])
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meta/network-origins/2026-09/ip-ranges/simple',
    sValidator(
      'query',
      z.object({
        direction: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['INGRESS', 'EGRESS']).meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        service: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'])
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', WebhookSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        'subscription-id': z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/meta/network-origins/2026-09/ip-ranges/webhook-subscriptions/:appId/:subscription-id/test',
    sValidator(
      'param',
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        'subscription-id': z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
