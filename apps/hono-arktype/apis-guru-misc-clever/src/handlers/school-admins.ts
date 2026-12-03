import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const schoolAdminsHandler = new Hono()
  .get(
    '/school_admins',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/school_admins/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/school_admins/:id/schools',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': 'string',
        'ending_before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
