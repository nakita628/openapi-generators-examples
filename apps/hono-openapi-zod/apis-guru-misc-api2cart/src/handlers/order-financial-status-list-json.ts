import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const orderFinancialStatusListJsonHandler = new Hono().get(
  '/order.financial_status.list.json',
  describeRoute({
    description: 'Retrieve list of financial statuses',
    operationId: 'OrderFinancialStatusList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    order_financial_statuses: z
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
