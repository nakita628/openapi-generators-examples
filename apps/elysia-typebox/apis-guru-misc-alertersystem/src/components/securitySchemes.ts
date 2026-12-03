export const OauthSecurityScheme = {
  description: 'OAuth 2.0 client credentials Grant',
  flows: {
    clientCredentials: {
      scopes: { full: 'Full access', read: 'Read-only access' },
      tokenUrl: '/oauth/v2/access-token/',
    },
  },
  type: 'oauth2',
} as const
