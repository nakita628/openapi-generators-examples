import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const vinDecodeHandler = new Hono().get(
  '/vinDecode',
  describeRoute({
    description:
      'Decodes the provided North American vin and provides recall information if available. \nWe require at least the first 12 out of 17 characters in the vin to attempt a decode. The vin is not case sensitive.\nIf passEmpty (default False) is True we will also include the empty fields in the response json. \nIf includeRecall (default True) is True we will include recall data reported to the NHTSA. Set False for a faster response.',
    operationId: 'vinDecode_vinDecode_get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
          },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Vin decoder and Recall Info',
    tags: ['Vehicle Data', 'Starter Plan Or Greater'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        jwt: Schema.String,
        vin: Schema.String,
        passEmpty: Schema.String.check(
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
        includeRecall: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
