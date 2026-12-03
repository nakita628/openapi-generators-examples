import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'result?': ProductSchema,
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
    tags: ['product'],
  }),
  validator(
    'query',
    type({
      id: 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'currency_id?': 'string',
      'report_request_id?': 'string',
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
