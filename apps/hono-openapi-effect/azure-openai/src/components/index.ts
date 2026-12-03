import { Schema } from 'effect'

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      message: Schema.optionalKey(Schema.String),
      param: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'errorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const BearerSecurityScheme = {
  type: 'oauth2',
  flows: {
    implicit: {
      authorizationUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
      scopes: {},
    },
  },
  'x-tokenInfoFunc': 'api.middleware.auth.bearer_auth',
  'x-scopeValidateFunc': 'api.middleware.auth.validate_scopes',
}
export const ApiKeySecurityScheme = { type: 'apiKey', name: 'api-key', in: 'header' }
