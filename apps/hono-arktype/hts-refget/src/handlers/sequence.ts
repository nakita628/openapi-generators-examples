import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sequenceHandler = new Hono()
  .get('/sequence/service-info', (c) => { throw new Error('Not implemented') })
  .get(
    '/sequence/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    sValidator('header', type({ 'range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sequence/:id/metadata', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
