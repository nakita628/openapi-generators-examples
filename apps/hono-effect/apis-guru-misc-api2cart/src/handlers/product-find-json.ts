import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        find_value: Schema.String,
        find_where: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
        find_params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('whole_words')),
        ),
        find_what: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('product'))),
        lang_id: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
