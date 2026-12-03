import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const requirementsHandler = new Hono()
  .get(
    '/requirements',
    sValidator(
      'query',
      type({
        'filter[country_code]?': 'string',
        'filter[phone_number_type]?': "'local' | 'national' | 'toll-free'",
        'filter[action]?': "'ordering' | 'porting'",
        'sort[]?': "'action' | 'country_code' | 'locality' | 'phone_number_type'",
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
  .get('/requirements/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
