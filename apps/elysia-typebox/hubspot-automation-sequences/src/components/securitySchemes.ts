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
        'automation.sequences.create': '',
        'automation.sequences.delete': '',
        'automation.sequences.edit': '',
        'automation.sequences.enrollments.write': '',
        'automation.sequences.read': '',
        'automation.sequences.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'automation.sequences.create': { user: ['public', 'private'], developer: false },
    'automation.sequences.delete': { user: ['public', 'private'], developer: false },
    'automation.sequences.edit': { user: ['public', 'private'], developer: false },
    'automation.sequences.enrollments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'automation.sequences.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'automation.sequences.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
} as const
