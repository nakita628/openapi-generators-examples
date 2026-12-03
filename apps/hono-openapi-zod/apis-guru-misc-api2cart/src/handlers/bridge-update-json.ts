import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const bridgeUpdateJsonHandler = new Hono().post(
  '/bridge.update.json',
  describeRoute({
    description: 'Update bridge in the store.',
    operationId: 'BridgeUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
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
