export const ApiKeySecurityScheme = {
  description: '',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
} as const

export const FdcAuthSecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://api.fulfillment.com/v2/oauth/authorize',
      scopes: { oms: 'read & write access' },
    },
    password: {
      refreshUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
      scopes: { oms: 'read & write access' },
      tokenUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
} as const
