import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const AuthTokenParamsSchema = resolver(type('string'))
export const AuthTokenNotRequiredParamsSchema = resolver(type('string'))
export const UserIdParamsSchema = resolver(type('string'))
export const UserIdNotRequiredParamsSchema = resolver(type('string'))

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(type({ 'success?': 'boolean' })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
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
