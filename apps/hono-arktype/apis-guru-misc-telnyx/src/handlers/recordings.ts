import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recordingsHandler = new Hono()
  .get(
    '/recordings',
    sValidator(
      'query',
      type({
        'filter[conference_id]?': 'string',
        'filter[created_at][gte]?': 'string',
        'filter[created_at][lte]?': 'string',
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
  .get('/recordings/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
