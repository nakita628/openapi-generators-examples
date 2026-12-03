import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AuthTokenParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })),
)
export const AuthTokenNotRequiredParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })),
)
export const UserIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
)
export const UserIdNotRequiredParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
)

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
