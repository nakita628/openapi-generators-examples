export const BearerTokenSecurityScheme = {
  type: 'http',
  description: 'Default authentication mechanism',
  scheme: 'bearer',
} as const

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.vercel.com/oauth/authorize',
      tokenUrl: 'https://api.vercel.com/oauth/access_token',
      scopes: {},
    },
  },
} as const
