import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const StartParamsSchema = resolver(type('string'))
export const EndParamsSchema = resolver(type('string'))
export const AuthTokenParamsSchema = resolver(type('string'))
export const UserIdParamsSchema = resolver(type('string'))
export const CountParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const OffsetParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const SortParamsSchema = resolver(type('unknown'))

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
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: resolver(type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' })),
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
      schema: resolver(type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' })),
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
      schema: resolver(type({ 'success?': 'boolean' })),
      examples: { 'Example 1': { value: { success: true } } },
    },
  },
}
