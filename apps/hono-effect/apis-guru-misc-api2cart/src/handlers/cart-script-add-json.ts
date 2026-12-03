import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const cartScriptAddJsonHandler = new Hono().post(
  '/cart.script.add.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.String),
        html: Schema.optionalKey(Schema.String),
        src: Schema.optionalKey(Schema.String),
        load_method: Schema.optionalKey(Schema.String),
        scope: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('storefront'))),
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
