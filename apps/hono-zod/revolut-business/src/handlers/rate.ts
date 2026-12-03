import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CurrencySchema } from '../components'

export const rateHandler = new Hono().get(
  '/rate',
  sValidator(
    'query',
    z.object({
      from: CurrencySchema,
      amount: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      to: CurrencySchema,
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
