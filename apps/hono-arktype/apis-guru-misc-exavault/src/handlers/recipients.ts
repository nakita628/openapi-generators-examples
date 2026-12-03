import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  sValidator(
    'param',
    type({
      shareId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
  sValidator(
    'json',
    type({
      'recipientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'ID number of recipient to send a new invitation to.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
