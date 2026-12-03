import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const StartParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EndParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DepartmentIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AuthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const CountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const SortParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Unknown))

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
export const PermissionErrorResponse = {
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
export const StartendErrorResponse = {
  description: 'Bad Request',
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
        'Example 1': {
          value: {
            success: false,
            error: "must have required property 'start' [error-invalid-params]",
            errorType: 'error-invalid-params',
          },
        },
        'Example 2': {
          value: { success: false, error: 'The "start" query parameter must be a valid date.' },
        },
        'Example 3': {
          value: {
            success: false,
            error: "must have required property 'end' [error-invalid-params]",
            errorType: 'error-invalid-params',
          },
        },
        'Example 4': {
          value: { success: false, error: 'The "end" query parameter must be a valid date.' },
        },
      },
    },
  },
}
