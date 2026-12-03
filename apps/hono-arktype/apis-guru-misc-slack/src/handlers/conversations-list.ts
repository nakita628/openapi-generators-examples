import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsListHandler = new Hono().get(
  '/conversations.list',
  sValidator(
    'query',
    type({
      'token?': 'string',
      'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'types?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
