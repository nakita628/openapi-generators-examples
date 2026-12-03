import { Type } from 'typebox'

export const XAuthTokenParamsSchema = Type.String()
export const XUserIdParamsSchema = Type.String()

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
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}
