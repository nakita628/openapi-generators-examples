import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const categoryAssignJsonHandler = new Hono().post(
  '/category.assign.json',
  describeRoute({
    description: 'Assign category to product',
    operationId: 'CategoryAssign',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({}).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['category'],
  }),
  validator(
    'query',
    z.object({
      product_id: z.string(),
      category_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
