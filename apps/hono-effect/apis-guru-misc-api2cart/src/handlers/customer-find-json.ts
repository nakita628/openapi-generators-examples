import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const customerFindJsonHandler = new Hono().get(
  '/customer.find.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        find_value: Schema.String,
        find_where: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('email'))),
        find_params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('whole_words')),
        ),
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
