import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartDisconnectJsonHandler = new Hono().get(
  '/cart.disconnect.json',
  describeRoute({
    deprecated: true,
    description: 'Disconnect with the store and clear store session data.',
    operationId: 'CartDisconnect',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ connection: z.string().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ delete_bridge: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
