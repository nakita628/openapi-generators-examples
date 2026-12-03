export const AccessPointApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'X-API-Key',
  type: 'apiKey',
} as const

export const AccessPointApiKeyQuerySecurityScheme = {
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
} as const

export const AccessPointOAuthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: '/oauth/authorize/',
      scopes: { 'nla:exposed_actions:execute': 'Execute exposed actions' },
      tokenUrl: '/oauth/token/',
    },
  },
  type: 'oauth2',
} as const

export const SessionAuthSecurityScheme = {
  in: 'cookie',
  name: 'sessionid',
  type: 'apiKey',
} as const
