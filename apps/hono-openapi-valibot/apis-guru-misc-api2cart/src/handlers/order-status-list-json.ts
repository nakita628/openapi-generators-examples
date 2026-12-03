import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({
                      cart_order_statuses: v.array(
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
  validator('query', v.partial(v.object({ store_id: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
