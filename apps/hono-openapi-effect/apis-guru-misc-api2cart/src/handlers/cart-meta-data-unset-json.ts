import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ status: Schema.optionalKey(Schema.Boolean) }),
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
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        entity_id: Schema.String,
        entity: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('product'))),
        store_id: Schema.optionalKey(Schema.String),
        key: Schema.String,
        id: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
