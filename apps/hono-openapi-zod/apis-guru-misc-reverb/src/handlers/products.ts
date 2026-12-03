import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const productsHandler = new Hono()
  .get(
    '/products/reviews/:id',
    describeRoute({
      description: 'View a review',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'View a review',
      tags: ['products'],
    }),
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        body: z.string().meta({ description: 'Content of the review' }).exactOptional(),
        rating: z.int().meta({ description: 'Rating from 1 to 5' }).exactOptional(),
        title: z.string().meta({ description: 'Title for the review' }).exactOptional(),
      }),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
