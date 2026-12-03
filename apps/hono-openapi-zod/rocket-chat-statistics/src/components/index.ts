import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StartParamsSchema = resolver(z.string())
export const EndParamsSchema = resolver(z.string())
export const AuthTokenParamsSchema = resolver(z.string())
export const UserIdParamsSchema = resolver(z.string())
export const CountParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const SortParamsSchema = resolver(z.any())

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
export const KeyErrorResponse = {
  description: 'Bad Request',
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
      schema: resolver(z.object({ success: z.boolean().exactOptional() })),
      examples: { 'Example 1': { value: { success: true } } },
    },
  },
}
