import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      order_financial_statuses: v.array(
                        v.partial(v.object({ id: v.string(), name: v.string() })),
                      ),
                    }),
                  ),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
