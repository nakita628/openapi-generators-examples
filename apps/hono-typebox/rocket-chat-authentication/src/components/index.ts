import { Type } from 'typebox'

export const AuthTokenParamsSchema = Type.String({
  examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
})
export const AuthTokenNotRequiredParamsSchema = Type.String({
  examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
})
export const UserIdParamsSchema = Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] })
export const UserIdNotRequiredParamsSchema = Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] })

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Type.Object({ success: Type.Optional(Type.Boolean()) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Type.Object({
        success: Type.Optional(Type.Boolean()),
        error: Type.Optional(Type.String()),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
