import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const referenceDataHandler = new Hono().get(
  '/reference-data/recommended-locations',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        cityCodes: Schema.String,
        travelerCountryCode: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 2, {
            expected: 'a string of 2 characters',
          }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed('FR'))),
        destinationCountryCodes: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
