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
        'crm.import': '',
        'crm.objects.companies.import': '',
        'crm.objects.contacts.import': '',
        'crm.objects.deals.import': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.import': { portal: ['public', 'private'], developer: true },
    'crm.objects.companies.import': { user: ['public'], developer: false },
    'crm.objects.contacts.import': { user: ['public'], developer: false },
    'crm.objects.deals.import': { user: ['public'], developer: false },
  },
} as const
