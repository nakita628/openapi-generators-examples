import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorResponse } from '../components'

export const statsHandler = new Hono().get(
  '/stats',
  describeRoute({
    summary: 'Retrieve usage statistics for an application',
    operationId: 'getStats',
    description:
      'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
    tags: ['Stats'],
    responses: {
      '2XX': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
      },
      default: ErrorResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
        start: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        end: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('now'))),
        direction: Schema.Literals(['forwards', 'backwards']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('backwards')),
        ),
        unit: Schema.Literals(['minute', 'hour', 'day', 'month']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('minute')),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
