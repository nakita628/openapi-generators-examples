import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const XAuthTokenParamsSchema = resolver(type('string'))
export const XUserIdParamsSchema = resolver(type('string'))

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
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
      schema: resolver(type({ 'success?': 'boolean' })),
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}
