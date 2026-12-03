import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { MuseumHoursSchema, BadRequestResponse, NotFoundResponse } from '../components'

export const museumHoursHandler = new Hono().get(
  '/museum-hours',
  describeRoute({
    summary: 'Get museum hours',
    description: 'Get upcoming museum operating hours.',
    operationId: 'getMuseumHours',
    tags: ['Operations'],
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MuseumHoursSchema)),
            examples: {
              default_example: { $ref: '#/components/examples/GetMuseumHoursResponseExample' },
            },
          },
        },
      },
      '400': BadRequestResponse,
      '404': NotFoundResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        startDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2023-02-23'] }),
        ),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
          .annotate({ jsonSchemaExamples: [2] }),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(30))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
          .annotate({ jsonSchemaExamples: [15] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
