import { Type, Codec } from 'typebox'

export const StartParamsSchema = Type.String()
export const EndParamsSchema = Type.String()
export const AuthTokenParamsSchema = Type.String()
export const UserIdParamsSchema = Type.String()
export const CountParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const OffsetParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const SortParamsSchema = Type.Any()

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Type.Object({
        success: Type.Optional(Type.Boolean()),
        error: Type.Optional(Type.String()),
      }),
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
      schema: Type.Object({
        success: Type.Optional(Type.Boolean()),
        error: Type.Optional(Type.String()),
        errorType: Type.Optional(Type.String()),
      }),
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
export const KeyErrorResponse = {
  description: 'Bad Request',
  content: {
    'application/json': {
      schema: Type.Object({
        success: Type.Optional(Type.Boolean()),
        error: Type.Optional(Type.String()),
        errorType: Type.Optional(Type.String()),
      }),
      examples: {
        'Missing key': {
          value: {
            success: false,
            error: "must have required property 'start'",
            errorType: 'error-invalid-params',
          },
        },
        'Invalid date format': {
          value: {
            success: false,
            error: 'must match format "date-time"',
            errorType: 'error-invalid-params',
          },
        },
        'Unknown parameter': {
          value: {
            success: false,
            error: 'must NOT have additional properties',
            errorType: 'error-invalid-params',
          },
        },
      },
    },
  },
}
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Type.Object({ success: Type.Optional(Type.Boolean()) }),
      examples: { 'Example 1': { value: { success: true } } },
    },
  },
}
