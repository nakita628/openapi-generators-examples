import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mailboxProvidersHandler = new Hono().get(
  '/mailbox_providers/stats',
  sValidator(
    'query',
    type({
      'mailbox_providers?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
      start_date: 'string',
      'end_date?': 'string',
    }),
  ),
  sValidator('header', type({ 'on-behalf-of?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
