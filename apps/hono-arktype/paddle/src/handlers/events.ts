import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EventTypeNameSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    type({
      'after?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': 'string',
      'event_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventTypeNameSchema).array(),
      ),
      'filter?': 'string',
      'to?': 'string',
      'from?': 'string',
    }),
  ),
  sValidator('header', type({ 'skip-count?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
