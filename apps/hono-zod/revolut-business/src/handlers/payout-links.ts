import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreatePayoutLinkRequestSchema, PayoutLinkStateSchema } from '../components'

export const payoutLinksHandler = new Hono()
  .get(
    '/payout-links',
    sValidator(
      'query',
      z.object({
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PayoutLinkStateSchema).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        created_before: z.iso
          .datetime({ offset: true })
          .default('the date-time at which the request is made')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payout-links',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreatePayoutLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payout-links/:payout_link_id',
    sValidator('param', z.object({ payout_link_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payout-links/:payout_link_id/cancel',
    sValidator('param', z.object({ payout_link_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
