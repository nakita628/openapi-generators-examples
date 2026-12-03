import { Type, Codec } from 'typebox'

export const XUserIdParamsSchema = Type.String()
export const XAuthTokenParamsSchema = Type.String()
export const OffsetParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const CountParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const SortParamsSchema = Type.Any()
export const X2faCodeParamsSchema = Type.String()
export const X2faMethodParamsSchema = Type.String()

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
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Type.Object({ success: Type.Optional(Type.Boolean()) }),
      examples: { Success: { value: { success: true } } },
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
