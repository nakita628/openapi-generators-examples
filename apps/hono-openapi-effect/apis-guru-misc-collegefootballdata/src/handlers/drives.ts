import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { DriveSchema } from '../components'

export const drivesHandler = new Hono().get(
  '/drives',
  describeRoute({
    description: 'Get game drives',
    operationId: 'getDrives',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DriveSchema))),
          },
        },
        description: 'successful operation',
      },
    },
    summary: 'Drive data and results',
    tags: ['drives'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        seasonType: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('regular'))),
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
        week: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
        ),
        team: Schema.optionalKey(Schema.String),
        offense: Schema.optionalKey(Schema.String),
        defense: Schema.optionalKey(Schema.String),
        conference: Schema.optionalKey(Schema.String),
        offenseConference: Schema.optionalKey(Schema.String),
        defenseConference: Schema.optionalKey(Schema.String),
        classification: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
