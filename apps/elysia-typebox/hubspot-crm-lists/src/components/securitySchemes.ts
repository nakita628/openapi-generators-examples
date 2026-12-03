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
        'cms.membership.access_groups.write': '',
        'crm.lists.read': '',
        'crm.lists.write': '',
        'crm.segments.read': '',
        'crm.segments.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.membership.access_groups.write': { portal: ['public', 'private'], developer: false },
    'crm.lists.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.lists.write': { portal: ['public', 'private'], developer: false },
    'crm.segments.read': { user: ['public', 'private'], developer: false },
    'crm.segments.write': { user: ['public', 'private'], developer: false },
  },
} as const
