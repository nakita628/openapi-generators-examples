import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('id,name,description,price')),
        ),
        exclude: Schema.optionalKey(Schema.String),
        id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
