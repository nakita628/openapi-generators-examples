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
      scopes: { 'marketing-email': '', 'transactional-email': '' },
    },
  },
  'x-hubspot-app-availability': {
    'marketing-email': { portal: ['public', 'private'], developer: false },
    'transactional-email': { portal: ['public', 'private'], developer: false },
  },
} as const
