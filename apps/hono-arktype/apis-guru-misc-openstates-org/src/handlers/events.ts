import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EventIncludeSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Return events marked as deleted?'),
        'before?': type('string').describe(
          'Limit results to those starting before a given datetime.',
        ),
        'after?': type('string').describe(
          'Limit results to those starting before a given datetime.',
        ),
        'require_bills?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Limit results to events with associated bills.'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventIncludeSchema).array(),
          )
          .describe('Additional includes for the Event response.'),
        'apikey?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:event_id',
    sValidator('param', type({ event_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventIncludeSchema).array(),
          )
          .describe('Additional includes for the Event response.'),
        'apikey?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
