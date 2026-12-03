export const ApiKeyAuthSecurityScheme = {
  in: 'header',
  name: 'x-functions-key',
  type: 'apiKey',
} as const

export const OAuth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://hhs-prime.okta.com/oauth/authorize',
      scopes: {
        org_admin: 'Grants write access to single org',
        system_admin: 'Grants access to admin operations',
        user: 'Grants read access',
      },
      tokenUrl: 'https://hhs-prime.okta.com/oauth/token',
    },
  },
  type: 'oauth2',
} as const
