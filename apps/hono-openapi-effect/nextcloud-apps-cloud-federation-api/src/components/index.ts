import { Effect, Schema } from 'effect'

export const AddShareSchema = Schema.Struct({
  recipientDisplayName: Schema.String,
  recipientUserId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AddShare' })

export type AddShare = Schema.Schema.Type<typeof AddShareSchema>

export const ErrorSchema = Schema.Struct({ message: Schema.String }).annotate({
  identifier: 'Error',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ValidationErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    validationErrors: Schema.Array(
      Schema.Struct({ name: Schema.String, message: Schema.NullOr(Schema.String) }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
