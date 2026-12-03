import { type } from 'arktype'

export const StartParamsSchema = type('string')
export const EndParamsSchema = type('string')
export const DepartmentIdParamsSchema = type('string')
export const AuthTokenParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('unknown')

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
export const PermissionErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
