import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: CategorySchema,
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
    tags: ['category'],
  }),
  validator(
    'query',
    v.object({
      id: v.string(),
      params: v.optional(v.string(), 'id,parent_id,name,description'),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
