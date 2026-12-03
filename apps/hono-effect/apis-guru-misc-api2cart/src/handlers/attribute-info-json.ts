import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const attributeInfoJsonHandler = new Hono().get(
  '/attribute.info.json',
  sValidator(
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
