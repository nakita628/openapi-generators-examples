import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AuthTokenParamsSchema = resolver(v.string())
export const UserIdParamsSchema = resolver(v.string())
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [50] }),
  ),
)
export const CountParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    v.metadata({ examples: [10] }),
  ),
)
export const SortParamsSchema = resolver(v.string())
export const StartDateParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
)
export const EndDateParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
)
export const MethodParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['app:construct'] })),
)
export const LogLevelParamsSchema = resolver(v.pipe(v.string(), v.metadata({ examples: ['1'] })))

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
export const ForbiddenErrorResponse = {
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
