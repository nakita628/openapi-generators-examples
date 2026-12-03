import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ origin: Schema.String, destination: Schema.String })),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        departureDate: Schema.String,
        returnDate: Schema.String,
        service: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('amadeusBestPrice')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
