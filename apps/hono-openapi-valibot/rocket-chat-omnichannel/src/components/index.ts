import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StartParamsSchema = resolver(v.string())
export const EndParamsSchema = resolver(v.string())
export const DepartmentIdParamsSchema = resolver(v.string())
export const AuthTokenParamsSchema = resolver(v.string())
export const UserIdParamsSchema = resolver(v.string())
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const CountParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const SortParamsSchema = resolver(v.any())

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ success: v.boolean() }))),
      examples: { Success: { value: { success: true } } },
    },
  },
}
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
export const PermissionErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(v.object({ success: v.boolean(), error: v.string(), errorType: v.string() })),
      ),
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
      schema: resolver(
        v.partial(v.object({ success: v.boolean(), error: v.string(), errorType: v.string() })),
      ),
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
