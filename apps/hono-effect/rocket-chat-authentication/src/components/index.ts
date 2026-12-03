import { Schema } from 'effect'

export const AuthTokenParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
})
export const AuthTokenNotRequiredParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
})
export const UserIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'],
})
export const UserIdNotRequiredParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'],
})

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
