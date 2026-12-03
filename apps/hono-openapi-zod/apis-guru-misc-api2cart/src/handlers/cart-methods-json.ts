import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const cartMethodsJsonHandler = new Hono().get(
  '/cart.methods.json',
  describeRoute({
    description: 'Get list of cart methods',
    operationId: 'CartMethods',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ method: z.array(z.string()).exactOptional() }).exactOptional(),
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
    tags: ['cart'],
  }),
  (c) => { throw new Error('Not implemented') },
)
