import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hitsHandler = new Hono().get(
  '/hits',
  sValidator(
    'query',
    type({
      timeframe:
        "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': 'string',
      'fromDay?': 'string',
      'toDay?': 'string',
      'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
