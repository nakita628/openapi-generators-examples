import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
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
  .get('/contacts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/contacts/:id/district', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/contacts/:id/student', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
