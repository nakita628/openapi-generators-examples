import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const XUserIdParamsSchema = resolver(z.string())
export const XAuthTokenParamsSchema = resolver(z.string())
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const CountParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const SortParamsSchema = resolver(z.any())
export const X2faCodeParamsSchema = resolver(z.string())
export const X2faMethodParamsSchema = resolver(z.string())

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
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: resolver(z.object({ success: z.boolean().exactOptional() })),
      examples: { Success: { value: { success: true } } },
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
