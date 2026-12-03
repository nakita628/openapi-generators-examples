import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      type({
        'source_servicename?': 'string',
        'source_hostid?': 'string',
        'event_type?': type('string').and(/^[a-z0-9-_.*]+$/),
        'resource_type?': 'string',
        'resource_id?': 'string',
        'level?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    sValidator('query', type({ 'before?': 'string', 'since?': 'string', 'level?': 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId',
    sValidator('param', type({ eventId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:eventId',
    sValidator('param', type({ eventId: 'string' })),
    sValidator('header', type({ 'x-anchore-account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
