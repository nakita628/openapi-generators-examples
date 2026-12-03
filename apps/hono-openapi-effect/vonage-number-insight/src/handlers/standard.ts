import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { NiResponseJsonStandardSchema, NiResponseXmlStandardSchema } from '../components'

export const standardHandler = new Hono().get(
  '/standard/:format',
  describeRoute({
    description:
      'Provides [standard number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
    operationId: 'getNumberInsightStandard',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Union([NiResponseJsonStandardSchema])),
            ),
          },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NiResponseXmlStandardSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'Standard Number Insight',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
        country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
        cnam: Schema.String.check(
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
