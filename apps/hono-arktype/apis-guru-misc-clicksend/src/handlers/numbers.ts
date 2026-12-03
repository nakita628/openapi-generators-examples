import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const numbersHandler = new Hono()
  .get('/numbers', (c) => { throw new Error('Not implemented') })
  .post(
    '/numbers/buy/:dedicated_number',
    sValidator('param', type({ dedicated_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/numbers/search/:country?:search=1&:search_type=2',
    sValidator(
      'param',
      type({
        country: 'string',
        search: 'string',
        search_type: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
