import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    sValidator(
      'query',
      type({
        url: 'string',
        'status_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/redirect-to',
    sValidator(
      'form',
      type({
        'status_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        url: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect-to',
    sValidator(
      'form',
      type({
        'status_code?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        url: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/redirect-to', (c) => { throw new Error('Not implemented') })
  .patch('/redirect-to', (c) => { throw new Error('Not implemented') })
  .on('TRACE', '/redirect-to', (c) => { throw new Error('Not implemented') })
