import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AuthTokenParamsSchema = resolver(
  z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
)
export const AuthTokenNotRequiredParamsSchema = resolver(
  z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
)
export const UserIdParamsSchema = resolver(z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }))
export const UserIdNotRequiredParamsSchema = resolver(
  z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
)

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
