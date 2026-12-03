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
      scopes: {
        'cpq.quotes.read': '',
        'cpq.quotes.write': '',
        'crm.objects.quotes.read': '',
        'crm.objects.quotes.write': '',
        'settings.currencies.read': '',
        'settings.currencies.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cpq.quotes.read': { portal: ['public'], user: ['public'], developer: false },
    'cpq.quotes.write': { portal: ['public'], user: ['public'], developer: false },
    'crm.objects.quotes.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.write': { portal: ['public', 'private'], developer: false },
    'settings.currencies.read': { portal: ['public', 'private'], developer: false },
    'settings.currencies.write': { portal: ['public', 'private'], developer: false },
  },
} as const
