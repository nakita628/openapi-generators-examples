import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const comparisonShoppingPagesHandler = new Hono()
  .get(
    '/comparison_shopping_pages',
    describeRoute({
      description: 'Returns a set of comparison shopping pages based on the current params',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Returns a set of comparison shopping pages based on the current params',
      tags: ['comparison_shopping_pages'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/find',
    describeRoute({
      description: 'Show comparison shopping page',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Show comparison shopping page',
      tags: ['comparison_shopping_pages'],
    }),
    validator('query', type({ 'id?': 'string', 'slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id',
    describeRoute({
      responses: { default: { description: 'Unexpected error' } },
      tags: ['comparison_shopping_pages'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id/listings',
    describeRoute({
      description: 'Return new or used listings for a comparison shopping page',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Return new or used listings for a comparison shopping page',
      tags: ['comparison_shopping_pages'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      description: 'View reviews of a comparison shopping page',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'View reviews of a comparison shopping page',
      tags: ['comparison_shopping_pages'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
