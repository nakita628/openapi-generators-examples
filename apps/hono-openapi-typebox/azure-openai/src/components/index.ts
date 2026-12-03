import { Type, type Static } from 'typebox'

export const ErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        param: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'errorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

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
