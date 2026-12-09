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
        hubdb: '',
        'hubdb.rows.read': '',
        'hubdb.rows.write': '',
        'hubdb.tables.publish': '',
        'hubdb.tables.read': '',
        'hubdb.tables.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    hubdb: { developer: true },
    'hubdb.rows.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.rows.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.publish': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
} as const
