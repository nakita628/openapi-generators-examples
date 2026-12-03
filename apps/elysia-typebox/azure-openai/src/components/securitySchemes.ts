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
} as const

export const ApiKeySecurityScheme = { type: 'apiKey', name: 'api-key', in: 'header' } as const
