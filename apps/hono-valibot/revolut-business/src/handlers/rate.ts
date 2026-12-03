import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CurrencySchema } from '../components'

export const rateHandler = new Hono().get(
  '/rate',
  sValidator(
    'query',
    v.object({
      from: CurrencySchema,
      amount: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      to: CurrencySchema,
    }),
  ),
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
      ),
      'revolut-api-timestamp': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
      ),
      'revolut-api-signature': v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
