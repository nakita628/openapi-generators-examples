import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      entity_id: z.string(),
      entity: z.string().default('product').exactOptional(),
      store_id: z.string().exactOptional(),
      key: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      params: z.string().default('key,value').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
