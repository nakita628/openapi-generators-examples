import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const orderCountJsonHandler = new Hono().get(
  '/order.count.json',
  describeRoute({
    description: 'Count orders in store',
    operationId: 'OrderCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'orders_count?': 'number.integer' }),
                'return_code?': 'number.integer',
                'return_message?': 'string',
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
  validator(
    'query',
    type({
      'customer_id?': 'string',
      'customer_email?': 'string',
      'order_status?': 'string',
      'order_status_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'created_to?': 'string',
      'created_from?': 'string',
      'modified_to?': 'string',
      'modified_from?': 'string',
      'store_id?': 'string',
      'ids?': 'string',
      'order_ids?': 'string',
      'ebay_order_status?': 'string',
      'financial_status?': 'string',
      'fulfillment_status?': 'string',
      'shipping_method?': 'string',
      'delivery_method?': 'string',
      'ship_node_type?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
