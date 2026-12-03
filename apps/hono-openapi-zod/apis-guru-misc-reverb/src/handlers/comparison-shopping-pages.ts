import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator(
      'query',
      z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id',
    describeRoute({
      responses: { default: { description: 'Unexpected error' } },
      tags: ['comparison_shopping_pages'],
    }),
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        condition: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
