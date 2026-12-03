import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const productsHandler = new Hono()
  .get(
    '/products/reviews/:id',
    describeRoute({
      description: 'View a review',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'View a review',
      tags: ['products'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/products/reviews/:id',
    describeRoute({
      description: 'Update a review',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_reviews'] }],
      summary: 'Update a review',
      tags: ['products'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          body: v.pipe(v.string(), v.description('Content of the review')),
          rating: v.pipe(v.pipe(v.number(), v.integer()), v.description('Rating from 1 to 5')),
          title: v.pipe(v.string(), v.description('Title for the review')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:slug/reviews',
    describeRoute({
      description: 'View reviews of a comparison shopping page',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'View reviews of a comparison shopping page',
      tags: ['products'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/:slug/reviews',
    describeRoute({
      description: 'Create a review for a product',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_reviews'] }],
      summary: 'Create a review for a product',
      tags: ['products'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
