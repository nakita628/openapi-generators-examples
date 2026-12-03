import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statsHandler = new Hono().get(
  '/stats',
  sValidator(
    'query',
    type({
      'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
      'start?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end?': 'string',
      'direction?': "'forwards' | 'backwards'",
      'unit?': "'minute' | 'hour' | 'day' | 'month'",
    }),
  ),
  sValidator('header', type({ 'x-ably-version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
