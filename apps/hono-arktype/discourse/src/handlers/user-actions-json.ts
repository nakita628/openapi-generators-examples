import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  sValidator(
    'query',
    type({
      offset: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      username: 'string',
      filter: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
