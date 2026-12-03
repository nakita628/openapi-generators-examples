import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const callEventsHandler = new Hono().get(
  '/call_events',
  sValidator(
    'query',
    type({
      'filter[call_leg_id]?': 'string.uuid',
      'filter[call_session_id]?': 'string.uuid',
      'filter[status]?': "'delivered' | 'failed'",
      'filter[type]?': "'command' | 'webhook'",
      'filter[event_timestamp][gt]?': 'string',
      'filter[event_timestamp][gte]?': 'string',
      'filter[event_timestamp][lt]?': 'string',
      'filter[event_timestamp][lte]?': 'string',
      'filter[event_timestamp][eq]?': 'string',
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
