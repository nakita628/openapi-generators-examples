import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProductSchema } from '../components'

export const productInfoJsonHandler = new Hono().get(
  '/product.info.json',
  describeRoute({
    description: 'Get product info about product ID *** or specify other product ID.',
    operationId: 'ProductInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: ProductSchema,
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
    tags: ['product'],
  }),
  validator(
    'query',
    v.object({
      id: v.string(),
      params: v.optional(v.string(), 'id,name,description,price,categories_ids'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      currency_id: v.optional(v.string()),
      report_request_id: v.optional(v.string()),
      disable_report_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
