import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const attributeTypeListJsonHandler = new Hono().get(
  '/attribute.type.list.json',
  describeRoute({
    description: 'Get list of supported attributes types',
    operationId: 'AttributeTypeList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'attribute_type?': 'string[]' }),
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
    tags: ['attribute'],
  }),
  (c) => { throw new Error('Not implemented') },
)
