import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const BearerAuthSecurityScheme = { bearerFormat: 'Token', scheme: 'bearer', type: 'http' }

export const postCheckCodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('123456'))),
      email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('test@test.com'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postSendCodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.Boolean),
      success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    }),
  ),
})
