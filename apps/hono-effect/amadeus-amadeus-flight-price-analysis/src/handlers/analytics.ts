import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const analyticsHandler = new Hono().get(
  '/analytics/itinerary-price-metrics',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        originIataCode: Schema.String.check(
          Schema.isPattern(/[a-zA-Z]{3}/),
          Schema.makeFilter((input) => [...input].length === 3, {
            expected: 'a string of 3 characters',
          }),
        ),
        destinationIataCode: Schema.String.check(
          Schema.isPattern(/[a-zA-Z]{3}/),
          Schema.makeFilter((input) => [...input].length === 3, {
            expected: 'a string of 3 characters',
          }),
        ),
        departureDate: Schema.String,
        currencyCode: Schema.String.check(
          Schema.isPattern(/[a-zA-Z]{3}/),
          Schema.makeFilter((input) => [...input].length === 3, {
            expected: 'a string of 3 characters',
          }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed('EUR'))),
        oneWay: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
