import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      customer_id: v.optional(v.string()),
      customer_email: v.optional(v.string()),
      phone: v.optional(v.string()),
      order_status: v.optional(v.string()),
      order_status_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      page_cursor: v.optional(v.string()),
      sort_by: v.optional(v.string(), 'order_id'),
      sort_direction: v.optional(v.string(), 'asc'),
      params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      created_to: v.optional(v.string()),
      created_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      store_id: v.optional(v.string()),
      ids: v.optional(v.string()),
      order_ids: v.optional(v.string()),
      ebay_order_status: v.optional(v.string()),
      basket_id: v.optional(v.string()),
      financial_status: v.optional(v.string()),
      fulfillment_status: v.optional(v.string()),
      shipping_method: v.optional(v.string()),
      skip_order_ids: v.optional(v.string()),
      since_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      is_deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      shipping_country_iso3: v.optional(v.string()),
      enable_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      delivery_method: v.optional(v.string()),
      ship_node_type: v.optional(v.string()),
      currency_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
