export const Oauth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: '/oauth/authorize',
      scopes: { all: 'every operation is allowed' },
      tokenUrl: '/oauth/token',
    },
  },
  type: 'oauth2',
} as const
