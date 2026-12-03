import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
        exclude: Schema.optionalKey(Schema.String),
        request_from_date: Schema.optionalKey(Schema.String),
        request_to_date: Schema.optionalKey(Schema.String),
        store_url: Schema.optionalKey(Schema.String),
        store_key: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
