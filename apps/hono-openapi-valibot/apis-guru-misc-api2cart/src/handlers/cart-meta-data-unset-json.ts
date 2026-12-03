import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cartMetaDataUnsetJsonHandler = new Hono().delete(
  '/cart.meta_data.unset.json',
  describeRoute({
    description: 'Unset meta data for a specific entity',
    operationId: 'CartMetaDataUnset',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ status: v.boolean() })),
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
    tags: ['cart'],
  }),
  validator(
    'query',
    v.object({
      entity_id: v.string(),
      entity: v.optional(v.string(), 'product'),
      store_id: v.optional(v.string()),
      key: v.string(),
      id: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
