import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const productFieldsJsonHandler = new Hono().get(
  '/product.fields.json',
  describeRoute({
    description: 'Retrieve all available fields for product item in store.',
    operationId: 'ProductFields',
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
    tags: ['product'],
  }),
  (c) => { throw new Error('Not implemented') },
)
