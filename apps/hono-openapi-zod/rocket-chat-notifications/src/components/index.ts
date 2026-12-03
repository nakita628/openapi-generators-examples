import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const XAuthTokenParamsSchema = resolver(z.string())
export const XUserIdParamsSchema = resolver(z.string())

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
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}
