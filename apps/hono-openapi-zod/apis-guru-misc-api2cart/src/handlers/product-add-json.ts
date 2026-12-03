import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProductAddSchema } from '../components'

export const productAddJsonHandler = new Hono().post(
  '/product.add.json',
  describeRoute({
    description: 'Add new product to store.',
    operationId: 'ProductAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ product_id: z.string().exactOptional() }).exactOptional(),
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
    tags: ['product'],
  }),
  validator('json', ProductAddSchema),
  (c) => { throw new Error('Not implemented') },
)
