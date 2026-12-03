export const ApiKeySecurityScheme = {
  type: 'apiKey',
  description: 'API key in query param.',
  name: 'api_key',
  in: 'query',
} as const

export const XRiotTokenSecurityScheme = {
  type: 'apiKey',
  description: 'API key in header.',
  name: 'X-Riot-Token',
  in: 'header',
} as const

export const RsoSecurityScheme = {
  type: 'oauth2',
  description: 'Riot Sign-On (RSO).',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.riotgames.com/authorize',
      tokenUrl: 'https://auth.riotgames.com/token',
      scopes: {
        openid: 'Required, scope for authentication.',
        cpid: 'Returns the game region for League of Legends.',
        offline_access:
          'Allows Refresh Tokens to be used to retrieve new access_tokens that have access to the /userinfo endpoint.',
      },
    },
  },
} as const
