import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CategorySchema } from '../components'

export const categoryInfoJsonHandler = new Hono().get(
  '/category.info.json',
  describeRoute({
    description: 'Get category info about category ID*** or specify other category ID.',
    operationId: 'CategoryInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': CategorySchema,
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
      id: 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
