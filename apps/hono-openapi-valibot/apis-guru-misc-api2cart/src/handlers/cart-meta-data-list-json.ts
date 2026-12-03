import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      entity_id: v.string(),
      entity: v.optional(v.string(), 'product'),
      store_id: v.optional(v.string()),
      key: v.optional(v.string()),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      page_cursor: v.optional(v.string()),
      params: v.optional(v.string(), 'key,value'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
