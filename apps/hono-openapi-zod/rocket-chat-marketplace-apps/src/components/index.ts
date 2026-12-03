import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AuthTokenParamsSchema = resolver(z.string())
export const UserIdParamsSchema = resolver(z.string())
export const OffsetParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [50] }),
)
export const CountParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [10] }),
)
export const SortParamsSchema = resolver(z.string())
export const StartDateParamsSchema = resolver(
  z.string().meta({ examples: ['2025-05-25T06:06:45.954Z'] }),
)
export const EndDateParamsSchema = resolver(
  z.string().meta({ examples: ['2025-05-25T06:06:45.954Z'] }),
)
export const MethodParamsSchema = resolver(z.string().meta({ examples: ['app:construct'] }))
export const LogLevelParamsSchema = resolver(z.string().meta({ examples: ['1'] }))

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(z.object({ success: z.boolean().exactOptional() })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(
        z.object({ success: z.boolean().exactOptional(), error: z.string().exactOptional() }),
      ),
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
        z.object({
          success: z.boolean().exactOptional(),
          error: z.string().exactOptional(),
          errorType: z.string().exactOptional(),
        }),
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
