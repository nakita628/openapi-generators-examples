export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' } as const

export const MwoAuthSecurityScheme = {
  description: 'OAuth2 authentication, Client Credentials flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: '/token',
      refreshUrl: '/token',
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
    clientCredentials: {
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
    password: {
      refreshUrl: '/token',
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
  },
  type: 'oauth2',
} as const
