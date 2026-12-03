import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const cartMetaDataSetJsonHandler = new Hono().post(
  '/cart.meta_data.set.json',
  describeRoute({
    description: 'Set meta data for a specific entity',
    operationId: 'CartMetaDataSet',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ id: Schema.optionalKey(Schema.String) }),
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
        value: Schema.String,
        namespace: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
