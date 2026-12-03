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
        automation: '',
        'workflows.delete': '',
        'workflows.publish': '',
        'workflows.read': '',
        'workflows.trigger': '',
        'workflows.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    automation: { portal: ['public', 'private'], developer: false },
    'workflows.delete': { user: ['public', 'private'], developer: false },
    'workflows.publish': { user: ['public', 'private'], developer: false },
    'workflows.read': { user: ['public', 'private'], developer: false },
    'workflows.trigger': { user: ['public', 'private'], developer: false },
    'workflows.write': { user: ['public', 'private'], developer: false },
  },
} as const
