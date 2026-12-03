import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'average?': type('number').describe('Avarage rating of the product.'),
                'totalCount?': type('number').describe('Total amount of ranting of the product.'),
              }).describe(''),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Product Rating',
    tags: ['Rating'],
  }),
  validator('param', type({ productId: 'string' })),
  validator('header', type({ 'content-type': 'string', accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
