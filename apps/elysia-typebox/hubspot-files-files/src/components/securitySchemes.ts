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
        files: '',
        'files.delete': '',
        'files.read': '',
        'files.ui_hidden.read': '',
        'files.ui_hidden.write': '',
        'files.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    files: { developer: true },
    'files.delete': { portal: ['public', 'private'], developer: false },
    'files.read': { portal: ['public', 'private'], user: ['public'], developer: false },
    'files.ui_hidden.read': { portal: ['public', 'private'], developer: false },
    'files.ui_hidden.write': { portal: ['public', 'private'], developer: false },
    'files.write': { portal: ['public', 'private'], user: ['public'], developer: false },
  },
} as const
