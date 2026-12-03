import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AccountUnauthorizedSchema, CountrySchema, InboundNumbersSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account/numbers',
  describeRoute({
    description: 'Retrieve all the inbound numbers associated with your Vonage account.',
    operationId: 'getOwnedNumbers',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InboundNumbersSchema)) },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InboundNumbersSchema)) },
        },
        description: 'OK',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccountUnauthorizedSchema)),
          },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(AccountUnauthorizedSchema)) },
        },
        description: 'Unauthorized',
      },
    },
    summary: 'List the numbers you own',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        application_id: Schema.optionalKey(Schema.String),
        has_application: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        country: Schema.optionalKey(CountrySchema),
        pattern: Schema.optionalKey(Schema.String),
        search_pattern: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
