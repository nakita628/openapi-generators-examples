import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TransactionTypeSchema } from '../components'

export const transactionsHandler = new Hono().get(
  '/transactions',
  sValidator(
    'query',
    v.object({
      from: v.optional(v.string()),
      to: v.optional(v.string(), 'the date-time at which the request is made'),
      account: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(1000),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      type: v.optional(TransactionTypeSchema),
      request_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['invoice00912345'] }))),
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['created', 'pending', 'completed', 'declined', 'failed', 'reverted']),
          ),
        ),
      ),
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
