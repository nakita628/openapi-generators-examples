import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const orderFulfillmentStatusListJsonHandler = new Hono().get(
  '/order.fulfillment_status.list.json',
  describeRoute({
    description: 'Retrieve list of fulfillment statuses',
    operationId: 'OrderFulfillmentStatusList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    order_fulfillment_statuses: z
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
  (c) => { throw new Error('Not implemented') },
)
