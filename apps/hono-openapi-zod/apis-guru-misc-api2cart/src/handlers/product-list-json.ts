import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModelResponseProductListSchema } from '../components'

export const productListJsonHandler = new Hono().get(
  '/product.list.json',
  describeRoute({
    description: 'Get list of products from your store. Returns 10 products by default.',
    operationId: 'ProductList',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseProductListSchema) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['product'],
  }),
  validator(
    'query',
    z.object({
      page_cursor: z.string().exactOptional(),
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
      params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      category_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      avail_view: z.stringbool().exactOptional(),
      avail_sale: z.stringbool().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      currency_id: z.string().exactOptional(),
      product_ids: z.string().exactOptional(),
      since_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      report_request_id: z.string().exactOptional(),
      disable_report_cache: z.stringbool().default(false).exactOptional(),
      sort_by: z.string().default('id').exactOptional(),
      sort_direction: z.string().default('asc').exactOptional(),
      sku: z.string().exactOptional(),
      disable_cache: z.stringbool().default(false).exactOptional(),
      brand_name: z.string().exactOptional(),
      product_attributes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
