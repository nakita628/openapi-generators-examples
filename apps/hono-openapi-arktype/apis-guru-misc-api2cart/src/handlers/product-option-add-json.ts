import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productOptionAddJsonHandler = new Hono().post(
  '/product.option.add.json',
  describeRoute({
    description: 'Add product option from store.',
    operationId: 'ProductOptionAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'option_id?': 'string', 'product_option_id?': 'string' }),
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
      name: 'string',
      type: "'option_type_select' | 'option_type_text' | 'option_type_radio' | 'option_type_checkbox' | 'option_type_textarea' | 'option_type_readonly' | 'option_type_multiselect' | 'option_type_multicheckbox' | 'option_type_file' | 'option_type_date' | 'option_type_datetime' | 'option_type_time'",
      'product_id?': 'string',
      'default_option_value?': 'string',
      'option_values?': 'string',
      'description?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
