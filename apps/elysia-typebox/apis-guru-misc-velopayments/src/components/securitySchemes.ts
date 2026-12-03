export const OAuth2SecurityScheme = {
  description:
    'This API uses OAuth 2 with the Client Credentials grant flow. [More info](https://www.oauth.com/oauth2-servers/access-tokens/client-credentials)',
  flows: {
    clientCredentials: {
      scopes: { ' ': 'Scopes not required' },
      tokenUrl: 'https://api.sandbox.velopayments.com/v1/login',
    },
  },
  type: 'oauth2',
} as const

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' } as const

export const OAuthVeloBackOfficeSecurityScheme = {
  description:
    'This API uses OAuth 2 with the implicit grant flow. Authenticated user must have backoffice role [More info](https://api.example.com/docs/auth)',
  flows: {
    clientCredentials: {
      scopes: { ' ': 'Scopes not required' },
      tokenUrl: 'https://api.sandbox.velopayments.com/oauth/token',
    },
  },
  type: 'oauth2',
} as const
