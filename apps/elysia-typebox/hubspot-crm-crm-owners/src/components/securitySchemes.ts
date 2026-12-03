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
        'crm.objects.owners.read': '',
        'crm.pipelines.approval.read': '',
        'crm.pipelines.governance.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    automation: { portal: ['public', 'private'], developer: false },
    'crm.objects.owners.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.pipelines.approval.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.governance.write': { portal: ['public', 'private'], developer: false },
  },
} as const
