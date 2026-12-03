import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const XAuthTokenParamsSchema = resolver(v.string())
export const XUserIdParamsSchema = resolver(v.string())

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ success: v.boolean(), error: v.string() }))),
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
      schema: resolver(v.partial(v.object({ success: v.boolean() }))),
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}
