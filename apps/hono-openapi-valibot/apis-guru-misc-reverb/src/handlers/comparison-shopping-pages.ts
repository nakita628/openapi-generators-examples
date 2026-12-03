import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('query', v.partial(v.object({ id: v.string(), slug: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id',
    describeRoute({
      responses: { default: { description: 'Unexpected error' } },
      tags: ['comparison_shopping_pages'],
    }),
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        condition: v.string(),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
