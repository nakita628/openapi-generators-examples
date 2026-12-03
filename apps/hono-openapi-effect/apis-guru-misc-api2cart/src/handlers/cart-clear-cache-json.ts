import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const cartClearCacheJsonHandler = new Hono().post(
  '/cart.clear_cache.json',
  describeRoute({
    description: 'Clear cache on store.',
    operationId: 'CartClearCache',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ cache_cleared: Schema.optionalKey(Schema.String) }),
                  ),
                  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  return_message: Schema.optionalKey(Schema.String),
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
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ cache_type: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
