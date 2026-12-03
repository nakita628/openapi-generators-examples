import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TransactionTypeSchema } from '../components'

export const transactionsHandler = new Hono().get(
  '/transactions',
  sValidator(
    'query',
    type({
      'from?': 'string',
      'to?': 'string',
      'account?': 'string.uuid',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
      'type?': TransactionTypeSchema,
      'request_id?': 'string',
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created' | 'pending' | 'completed' | 'declined' | 'failed' | 'reverted'").array(),
      ),
    }),
  ),
  sValidator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
