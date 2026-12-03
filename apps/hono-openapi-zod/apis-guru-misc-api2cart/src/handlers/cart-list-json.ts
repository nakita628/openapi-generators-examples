import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const cartListJsonHandler = new Hono().get(
  '/cart.list.json',
  describeRoute({
    deprecated: true,
    description: 'Get list of supported carts',
    operationId: 'CartList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    supported_carts: z
                      .array(
                        z.object({
                          cart_id: z.string().exactOptional(),
                          cart_name: z.string().exactOptional(),
                          cart_versions: z.string().exactOptional(),
                          params: z.array(z.string()).exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [] }],
    tags: ['cart'],
  }),
  (c) => { throw new Error('Not implemented') },
)
