import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { TaxClassSchema } from '../components'

export const taxClassInfoJsonHandler = new Hono().get(
  '/tax.class.info.json',
  describeRoute({
    description: 'Get info about tax',
    operationId: 'TaxClassInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(TaxClassSchema),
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
    tags: ['tax'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        tax_class_id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
        lang_id: Schema.optionalKey(Schema.String),
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('tax_class_id,name,avail')),
        ),
        response_fields: Schema.optionalKey(Schema.String),
        exclude: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
