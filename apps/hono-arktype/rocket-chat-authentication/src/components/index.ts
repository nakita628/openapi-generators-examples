import { type } from 'arktype'

export const AuthTokenParamsSchema = type('string')
export const AuthTokenNotRequiredParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const UserIdNotRequiredParamsSchema = type('string')

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
