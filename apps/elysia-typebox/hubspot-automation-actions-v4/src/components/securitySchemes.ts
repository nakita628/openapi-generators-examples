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
        'workflows.all.delete': '',
        'workflows.all.publish': '',
        'workflows.all.read': '',
        'workflows.all.trigger': '',
        'workflows.all.write': '',
        'workflows.delete': '',
        'workflows.publish': '',
        'workflows.read': '',
        'workflows.trigger': '',
        'workflows.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'workflows.all.delete': { portal: ['public', 'private'], developer: false },
    'workflows.all.publish': { portal: ['public', 'private'], developer: false },
    'workflows.all.read': { portal: ['public', 'private'], developer: false },
    'workflows.all.trigger': { portal: ['public', 'private'], developer: false },
    'workflows.all.write': { portal: ['public', 'private'], developer: false },
    'workflows.delete': { user: ['public', 'private'], developer: false },
    'workflows.publish': { user: ['public', 'private'], developer: false },
    'workflows.read': { user: ['public', 'private'], developer: false },
    'workflows.trigger': { user: ['public', 'private'], developer: false },
    'workflows.write': { user: ['public', 'private'], developer: false },
  },
} as const
