import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  describeRoute({
    deprecated: false,
    description: 'Retrieves the rating of a specific product.',
    operationId: 'GetProductRating',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.pipe(
                v.partial(
                  v.object({
                    average: v.pipe(
                      v.number(),
                      v.description('Avarage rating of the product.'),
                      v.metadata({ examples: [3.86] }),
                    ),
                    totalCount: v.pipe(
                      v.number(),
                      v.description('Total amount of ranting of the product.'),
                      v.metadata({ examples: [7] }),
                    ),
                  }),
                ),
                v.description(''),
                v.metadata({ examples: [{ average: 3.86, totalCount: 7 }] }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Product Rating',
    tags: ['Rating'],
  }),
  validator('param', v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  validator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
