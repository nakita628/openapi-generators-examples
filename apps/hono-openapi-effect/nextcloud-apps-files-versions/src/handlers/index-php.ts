import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files_versions/preview',
  describeRoute({
    operationId: 'preview-get-preview',
    summary: 'Get the preview for a file version',
    tags: ['preview'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Preview returned',
        content: {
          '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
        },
      },
      '303': {
        description: 'Redirect to the mime icon url if mimeFallback is true',
        headers: { Location: { schema: { type: 'string' } } },
      },
      '400': {
        description: 'Getting preview is not possible',
        content: { 'application/json': { schema: {} } },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String }))),
          },
        },
      },
      '404': { description: 'Preview not found', content: { 'application/json': { schema: {} } } },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        x: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(44n))),
        y: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(44n))),
        version: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        mimeFallback: Schema.String.check(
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
