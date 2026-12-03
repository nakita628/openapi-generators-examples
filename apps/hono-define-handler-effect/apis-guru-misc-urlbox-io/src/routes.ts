import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'A machine-readable error code' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A human-readable error message' }),
    ),
  }),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const RedirectResponseSchema = Schema.Struct({
  location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL to follow for the long running request',
  }),
  message: Schema.String.annotate({
    description: 'A human-readable message indicating the need to follow the redirect',
  }),
})

export type RedirectResponse = Schema.Schema.Type<typeof RedirectResponseSchema>

export const RenderRequestSchema = Schema.Union([Schema.Unknown, Schema.Unknown])

export type RenderRequest = Schema.Schema.Type<typeof RenderRequestSchema>

export const RenderResponseSchema = Schema.Struct({
  renderUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL where the rendered output is stored',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The size of the rendered output in bytes' }),
  ),
})

export type RenderResponse = Schema.Schema.Type<typeof RenderResponseSchema>

export const SecretKeySecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'The Urlbox API uses your secret API key to authenticate. To find your secret key, login to the Urlbox dashboard at https://urlbox.io/dashboard.\n',
  scheme: 'bearer',
  type: 'http',
}

export const postV1RenderSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RenderRequestSchema),
  response: Schema.toStandardSchemaV1(RenderResponseSchema),
})
