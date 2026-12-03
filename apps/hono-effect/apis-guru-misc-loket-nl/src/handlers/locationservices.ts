import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const locationservicesHandler = new Hono().get(
  '/locationservices/address',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        postalCode: Schema.String,
        houseNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
