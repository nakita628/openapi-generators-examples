import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseProductAttributeListSchema } from '../components'

export const productAttributeListJsonHandler = new Hono().get(
  '/product.attribute.list.json',
  describeRoute({
    description: 'Get list of attributes and values.',
    operationId: 'ProductAttributeList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseProductAttributeListSchema) },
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
      product_id: 'string',
      'attribute_id?': 'string',
      'variant_id?': 'string',
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attribute_group_id?': 'string',
      'set_name?': 'string',
      'lang_id?': 'string',
      'store_id?': 'string',
      'sort_by?': 'string',
      'sort_direction?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
