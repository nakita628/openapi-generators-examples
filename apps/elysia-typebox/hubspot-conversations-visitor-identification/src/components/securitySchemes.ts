export const DeveloperHapikeySecurityScheme = {
  type: 'apiKey',
  name: 'hapikey',
  in: 'query',
} as const

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'conversations.visitor_identification.tokens.create': '' },
    },
  },
  'x-hubspot-app-availability': {
    'conversations.visitor_identification.tokens.create': {
      portal: ['public', 'private'],
      developer: false,
    },
  },
} as const
