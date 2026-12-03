import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const productUpdateJsonHandler = new Hono().put(
  '/product.update.json',
  describeRoute({
    description: 'Update price and quantity for a specific product',
    operationId: 'ProductUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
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
    tags: ['product'],
  }),
  validator(
    'query',
    z.object({
      id: z.string(),
      model: z.string().exactOptional(),
      old_price: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      price: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      special_price: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      sprice_create: z.string().exactOptional(),
      sprice_expire: z.string().exactOptional(),
      cost_price: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      retail_price: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quantity: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      weight: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      increase_quantity: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      reduce_quantity: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      warehouse_id: z.string().exactOptional(),
      reserve_quantity: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      manage_stock: z.stringbool().exactOptional(),
      backorder_status: z.string().exactOptional(),
      name: z.string().exactOptional(),
      sku: z.string().exactOptional(),
      visible: z.string().exactOptional(),
      manufacturer: z.string().exactOptional(),
      manufacturer_id: z.string().exactOptional(),
      categories_ids: z.string().exactOptional(),
      description: z.string().exactOptional(),
      short_description: z.string().exactOptional(),
      meta_title: z.string().exactOptional(),
      meta_keywords: z.string().exactOptional(),
      meta_description: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      in_stock: z.stringbool().exactOptional(),
      status: z.string().exactOptional(),
      seo_url: z.string().exactOptional(),
      report_request_id: z.string().exactOptional(),
      disable_report_cache: z.stringbool().default(false).exactOptional(),
      reindex: z.stringbool().default(true).exactOptional(),
      tags: z.string().exactOptional(),
      clear_cache: z.stringbool().default(true).exactOptional(),
      gtin: z.string().exactOptional(),
      taxable: z.stringbool().default(true).exactOptional(),
      product_class: z.string().exactOptional(),
      height: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      length: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      width: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      harmonized_system_code: z.string().exactOptional(),
      country_of_origin: z.string().exactOptional(),
      search_keywords: z.string().exactOptional(),
      barcode: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
