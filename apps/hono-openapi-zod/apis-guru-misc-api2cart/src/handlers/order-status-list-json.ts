import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const orderStatusListJsonHandler = new Hono().get(
  '/order.status.list.json',
  describeRoute({
    description: 'Retrieve list of statuses',
    operationId: 'OrderStatusList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    cart_order_statuses: z
                      .array(
                        z.object({
                          id: z.string().exactOptional(),
                          name: z.string().exactOptional(),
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
    security: [{ api_key: [], store_key: [] }],
    tags: ['order'],
  }),
  validator('query', z.object({ store_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
