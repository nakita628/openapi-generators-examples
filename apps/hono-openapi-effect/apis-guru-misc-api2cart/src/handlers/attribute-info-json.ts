import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(StoreAttributeSchema),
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
    tags: ['attribute'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
        lang_id: Schema.optionalKey(Schema.String),
        params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
        exclude: Schema.optionalKey(Schema.String),
        response_fields: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
