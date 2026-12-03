import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseProductChildItemListSchema } from '../components'

export const productChildItemListJsonHandler = new Hono().get(
  '/product.child_item.list.json',
  describeRoute({
    description: 'Get child items list of specific product(s).',
    operationId: 'ProductChildItemList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseProductChildItemListSchema) },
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
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'product_id?': 'string',
      'product_ids?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'currency_id?': 'string',
      'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'report_request_id?': 'string',
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
