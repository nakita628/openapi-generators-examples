import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ModelResponseCartMetaDataListSchema } from '../components'

export const cartMetaDataListJsonHandler = new Hono().get(
  '/cart.meta_data.list.json',
  describeRoute({
    description: 'Get entity meta data',
    operationId: 'CartMetaDataList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModelResponseCartMetaDataListSchema)),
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
        key: Schema.optionalKey(Schema.String),
        count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        page_cursor: Schema.optionalKey(Schema.String),
        params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('key,value'))),
        response_fields: Schema.optionalKey(Schema.String),
        exclude: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
