import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartDeleteJsonHandler = new Hono().delete(
  '/cart.delete.json',
  describeRoute({
    description: 'Remove store from API2Cart',
    operationId: 'CartDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ store: z.string().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ delete_bridge: z.stringbool().default(true).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
