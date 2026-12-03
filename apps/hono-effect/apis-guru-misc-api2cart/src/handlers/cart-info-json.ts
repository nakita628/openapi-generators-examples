import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const cartInfoJsonHandler = new Hono().get(
  '/cart.info.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('store_name,store_url,db_prefix')),
        ),
        response_fields: Schema.optionalKey(Schema.String),
        exclude: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
