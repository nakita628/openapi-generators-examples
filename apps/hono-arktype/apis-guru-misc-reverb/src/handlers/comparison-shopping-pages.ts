import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const comparisonShoppingPagesHandler = new Hono()
  .get('/comparison_shopping_pages', (c) => { throw new Error('Not implemented') })
  .get(
    '/comparison_shopping_pages/find',
    sValidator('query', type({ 'id?': 'string', 'slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/comparison_shopping_pages/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/comparison_shopping_pages/:id/listings',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        condition: 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id/reviews',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
