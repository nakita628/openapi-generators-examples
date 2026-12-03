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
        content: '',
        'marketing-email': '',
        'marketing.email.read': '',
        'marketing.email.write': '',
        marketplace_validation: '',
        'transactional-email': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    content: { portal: ['public', 'private'], developer: false },
    'marketing-email': { portal: ['public', 'private'], developer: false },
    'marketing.email.read': { user: ['public', 'private'], developer: false },
    'marketing.email.write': { user: ['public'], developer: false },
    marketplace_validation: { developer: true },
    'transactional-email': { portal: ['public', 'private'], developer: false },
  },
} as const
