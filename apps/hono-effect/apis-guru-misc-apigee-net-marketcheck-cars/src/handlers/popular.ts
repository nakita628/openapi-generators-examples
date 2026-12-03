import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const popularHandler = new Hono().get(
  '/popular/cars',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
        city_state: Schema.optionalKey(Schema.String),
        car_type: Schema.Literals(['new', 'used']),
        country: Schema.Literals(['us', 'ca', 'US', 'CA']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('us')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
