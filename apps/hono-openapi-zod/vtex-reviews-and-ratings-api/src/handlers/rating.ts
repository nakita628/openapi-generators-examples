import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .object({
                  average: z
                    .number()
                    .meta({ description: 'Avarage rating of the product.', examples: [3.86] })
                    .exactOptional(),
                  totalCount: z
                    .number()
                    .meta({ description: 'Total amount of ranting of the product.', examples: [7] })
                    .exactOptional(),
                })
                .meta({ description: '', examples: [{ average: 3.86, totalCount: 7 }] }),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Product Rating',
    tags: ['Rating'],
  }),
  validator('param', z.object({ productId: z.string().meta({ examples: ['1'] }) })),
  validator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
