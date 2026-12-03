import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const trendingHandler = new Hono()
  .get('/Trending/Categories/', (c) => { throw new Error('Not implemented') })
  .get(
    '/Trending/Categories/:categoryId/:pageNumber/',
    sValidator(
      'param',
      type({
        categoryId: 'string',
        pageNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Trending/Details/:trendingEntryType/:identifier/',
    sValidator(
      'param',
      type({
        identifier: 'string',
        trendingEntryType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The known entity types that you can have returned from Trending.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
