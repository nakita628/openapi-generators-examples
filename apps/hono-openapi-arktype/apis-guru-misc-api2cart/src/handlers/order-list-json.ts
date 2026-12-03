import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseOrderListSchema } from '../components'

export const orderListJsonHandler = new Hono().get(
  '/order.list.json',
  describeRoute({
    description: 'Get list of orders from store.',
    operationId: 'OrderList',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseOrderListSchema) } },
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
      'phone?': 'string',
      'order_status?': 'string',
      'order_status_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      'sort_by?': 'string',
      'sort_direction?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'created_to?': 'string',
      'created_from?': 'string',
      'modified_to?': 'string',
      'modified_from?': 'string',
      'store_id?': 'string',
      'ids?': 'string',
      'order_ids?': 'string',
      'ebay_order_status?': 'string',
      'basket_id?': 'string',
      'financial_status?': 'string',
      'fulfillment_status?': 'string',
      'shipping_method?': 'string',
      'skip_order_ids?': 'string',
      'since_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shipping_country_iso3?': 'string',
      'enable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'delivery_method?': 'string',
      'ship_node_type?': 'string',
      'currency_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
