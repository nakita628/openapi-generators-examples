import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const parsedMatchesHandler = new Hono().get(
  '/parsedMatches',
  sValidator(
    'query',
    type({
      'less_than_match_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
