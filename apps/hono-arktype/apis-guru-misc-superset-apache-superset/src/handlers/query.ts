import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const queryHandler = new Hono()
  .get('/query/', (c) => { throw new Error('Not implemented') })
  .get(
    '/query/distinct/:column_name',
    sValidator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/related/:column_name',
    sValidator('param', type({ column_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/:pk',
    sValidator(
      'param',
      type({
        pk: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
