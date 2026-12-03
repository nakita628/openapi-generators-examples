import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  describeRoute({
    tags: ['MediaInfo'],
    summary: 'Tests the network with a request with the size of the bitrate.',
    operationId: 'GetBitrateTestBytes',
    responses: {
      '200': {
        description: 'Test buffer returned.',
        content: {
          'application/octet-stream': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
    security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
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
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100000000),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(102400))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
