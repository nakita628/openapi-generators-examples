import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productAttributeValueUnsetJsonHandler = new Hono().post(
  '/product.attribute.value.unset.json',
  describeRoute({
    description: 'Removes attribute value for a product.',
    operationId: 'ProductAttributeValueUnset',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'success?': 'string' }),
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
      product_id: 'string',
      attribute_id: 'string',
      'store_id?': 'string',
      'include_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reindex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
