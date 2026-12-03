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
      scopes: { 'business_units_view.read': '' },
    },
  },
  'x-hubspot-app-availability': {
    'business_units_view.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
} as const
