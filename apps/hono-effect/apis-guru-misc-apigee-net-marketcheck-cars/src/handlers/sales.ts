import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const salesHandler = new Hono().get(
  '/sales/car',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(Schema.String),
        car_type: Schema.Literals(['new', 'used']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('used')),
        ),
        make: Schema.optionalKey(Schema.String),
        mm: Schema.optionalKey(Schema.String),
        ymm: Schema.optionalKey(Schema.String),
        ymmt: Schema.optionalKey(Schema.String),
        taxonomy_vin: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
        city_state: Schema.optionalKey(Schema.String),
        vin: Schema.optionalKey(Schema.String),
        country: Schema.Literals(['us', 'ca', 'US', 'CA']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('us')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
