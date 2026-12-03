import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TaxClassSchema } from '../components'

export const taxClassInfoJsonHandler = new Hono().get(
  '/tax.class.info.json',
  describeRoute({
    description: 'Get info about tax',
    operationId: 'TaxClassInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': TaxClassSchema,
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
    tags: ['tax'],
  }),
  validator(
    'query',
    type({
      tax_class_id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
