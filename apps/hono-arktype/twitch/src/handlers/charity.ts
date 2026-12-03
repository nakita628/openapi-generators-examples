import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const charityHandler = new Hono()
  .get('/charity/campaigns', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/charity/donations',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
