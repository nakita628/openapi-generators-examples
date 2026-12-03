import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const categoryAddJsonHandler = new Hono().post(
  '/category.add.json',
  describeRoute({
    description: 'Add new category in store',
    operationId: 'CategoryAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'category_id?': 'string' }),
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
    tags: ['category'],
  }),
  validator(
    'query',
    type({
      name: 'string',
      'parent_id?': 'string',
      'stores_ids?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_time?': 'string',
      'modified_time?': 'string',
      'description?': 'string',
      'meta_title?': 'string',
      'meta_description?': 'string',
      'meta_keywords?': 'string',
      'seo_url?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
