import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ProblemDetailsSchema } from '../components'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  describeRoute({
    operationId: 'GetBitrateTestBytes',
    responses: {
      '200': {
        content: {
          'application/octet-stream': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
        description: 'Test buffer returned.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          'application/json; profile="CamelCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
          'application/octet-stream': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Size has to be a numer between 0 and 10,000,000.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Tests the network with a request with the size of the bitrate.',
    tags: ['MediaInfo'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(102400)))
          .annotate({ description: 'The bitrate. Defaults to 102400.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
