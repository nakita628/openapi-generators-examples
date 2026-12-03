import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StoreAttributeSchema } from '../components'

export const attributeInfoJsonHandler = new Hono().get(
  '/attribute.info.json',
  describeRoute({
    description: 'Get attribute info',
    operationId: 'AttributeInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: StoreAttributeSchema.exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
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
  validator(
    'query',
    z.object({
      id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
