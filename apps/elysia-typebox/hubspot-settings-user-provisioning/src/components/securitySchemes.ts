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
        'crm.objects.users.read': '',
        'crm.objects.users.write': '',
        'settings.billing.write': '',
        'settings.users.read': '',
        'settings.users.teams.read': '',
        'settings.users.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.users.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.users.write': { portal: ['public', 'private'], developer: false },
    'settings.billing.write': { portal: ['public', 'private'], developer: false },
    'settings.users.read': { portal: ['public', 'private'], developer: false },
    'settings.users.teams.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'settings.users.write': { portal: ['public', 'private'], developer: false },
  },
} as const
