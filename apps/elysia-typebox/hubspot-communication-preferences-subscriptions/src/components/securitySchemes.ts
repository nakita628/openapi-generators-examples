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
        'communication_preferences.read': '',
        'communication_preferences.read_write': '',
        'communication_preferences.statuses.batch.read': '',
        'communication_preferences.statuses.batch.write': '',
        'communication_preferences.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'communication_preferences.read': { portal: ['public', 'private'], developer: false },
    'communication_preferences.read_write': { portal: ['public', 'private'], developer: false },
    'communication_preferences.statuses.batch.read': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.statuses.batch.write': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.write': { portal: ['public', 'private'], developer: false },
  },
} as const
