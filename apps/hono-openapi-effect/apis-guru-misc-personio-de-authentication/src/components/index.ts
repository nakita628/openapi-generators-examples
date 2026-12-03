import { Effect, Schema } from 'effect'

export const ResponseSchema = Schema.Struct({
  data: Schema.Struct({}),
  success: Schema.Boolean,
}).annotate({ identifier: 'Response' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const AuthenticationTokenResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(Schema.Struct({ token: Schema.String })) })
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
})().annotate({ identifier: 'AuthenticationTokenResponse' })

export type AuthenticationTokenResponse = Schema.Schema.Type<
  typeof AuthenticationTokenResponseSchema
>
