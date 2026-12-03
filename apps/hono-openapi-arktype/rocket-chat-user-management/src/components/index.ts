import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const AuthTokenParamsSchema = resolver(type('string'))
export const UserIdParamsSchema = resolver(type('string'))
export const X2faCodeParamsSchema = resolver(type('string'))
export const X2faMethodParamsSchema = resolver(type('string'))
export const OffsetParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const SortParamsSchema = resolver(type('unknown'))
export const CountParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)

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
      examples: { Success: { value: { success: true } } },
    },
  },
}
