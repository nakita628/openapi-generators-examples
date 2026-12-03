import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      customer_id: z.string().exactOptional(),
      customer_email: z.string().exactOptional(),
      phone: z.string().exactOptional(),
      order_status: z.string().exactOptional(),
      order_status_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      sort_by: z.string().default('order_id').exactOptional(),
      sort_direction: z.string().default('asc').exactOptional(),
      params: z
        .string()
        .default('order_id,customer,totals,address,items,bundles,status')
        .exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      ids: z.string().exactOptional(),
      order_ids: z.string().exactOptional(),
      ebay_order_status: z.string().exactOptional(),
      basket_id: z.string().exactOptional(),
      financial_status: z.string().exactOptional(),
      fulfillment_status: z.string().exactOptional(),
      shipping_method: z.string().exactOptional(),
      skip_order_ids: z.string().exactOptional(),
      since_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      is_deleted: z.stringbool().exactOptional(),
      shipping_country_iso3: z.string().exactOptional(),
      enable_cache: z.stringbool().default(false).exactOptional(),
      delivery_method: z.string().exactOptional(),
      ship_node_type: z.string().exactOptional(),
      currency_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
