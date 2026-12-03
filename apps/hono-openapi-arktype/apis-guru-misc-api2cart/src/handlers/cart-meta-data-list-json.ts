import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseCartMetaDataListSchema } from '../components'

export const cartMetaDataListJsonHandler = new Hono().get(
  '/cart.meta_data.list.json',
  describeRoute({
    description: 'Get entity meta data',
    operationId: 'CartMetaDataList',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ModelResponseCartMetaDataListSchema) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    type({
      entity_id: 'string',
      'entity?': 'string',
      'store_id?': 'string',
      'key?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
