import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AuthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [50] }),
  ),
)
export const CountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [10] }),
  ),
)
export const SortParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StartDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
  ),
)
export const EndDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
  ),
)
export const MethodParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['app:construct'] })),
)
export const LogLevelParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
)

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
      ),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            success: Schema.optionalKey(Schema.Boolean),
            error: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            success: Schema.optionalKey(Schema.Boolean),
            error: Schema.optionalKey(Schema.String),
            errorType: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}
