import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TransactionTypeSchema } from '../components'

export const transactionsHandler = new Hono().get(
  '/transactions',
  sValidator(
    'query',
    z.object({
      from: z.string().exactOptional(),
      to: z.string().default('the date-time at which the request is made').exactOptional(),
      account: z.uuid().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(1000),
        )
        .default(100)
        .exactOptional(),
      type: TransactionTypeSchema.exactOptional(),
      request_id: z
        .string()
        .meta({ examples: ['invoice00912345'] })
        .exactOptional(),
      state: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['created', 'pending', 'completed', 'declined', 'failed', 'reverted'])),
        )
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
