import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const cartMetaDataSetJsonHandler = new Hono().post(
  '/cart.meta_data.set.json',
  sValidator(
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
