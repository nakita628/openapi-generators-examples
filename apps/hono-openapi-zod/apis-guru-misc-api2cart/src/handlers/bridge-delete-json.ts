import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const bridgeDeleteJsonHandler = new Hono().post(
  '/bridge.delete.json',
  describeRoute({
    description: 'Delete bridge from the store.',
    operationId: 'BridgeDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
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
    tags: ['bridge'],
  }),
  (c) => { throw new Error('Not implemented') },
)
