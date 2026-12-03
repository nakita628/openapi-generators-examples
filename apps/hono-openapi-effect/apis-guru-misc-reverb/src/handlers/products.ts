import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const productsHandler = new Hono()
  .get(
    '/products/reviews/:id',
    describeRoute({
      description: 'View a review',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'View a review',
      tags: ['products'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content of the review' }),
          ),
          rating: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Rating from 1 to 5' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title for the review' }),
          ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
