import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const cartMetaDataUnsetJsonHandler = new Hono().delete(
  '/cart.meta_data.unset.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        entity_id: Schema.String,
        entity: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('product'))),
        store_id: Schema.optionalKey(Schema.String),
        key: Schema.String,
        id: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
