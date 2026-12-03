import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: StoreAttributeSchema,
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
    v.object({
      id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      params: v.optional(v.string(), 'force_all'),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
