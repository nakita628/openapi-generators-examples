import * as v from 'valibot'

export const AuthTokenParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
)
export const AuthTokenNotRequiredParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
)
export const UserIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] }),
)
export const UserIdNotRequiredParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] }),
)

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean() })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean(), error: v.string() })),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
