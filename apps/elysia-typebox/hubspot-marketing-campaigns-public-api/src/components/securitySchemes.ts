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
        'marketing.campaigns.read': '',
        'marketing.campaigns.revenue.full.read': '',
        'marketing.campaigns.revenue.lite.read': '',
        'marketing.campaigns.revenue.read': '',
        'marketing.campaigns.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'marketing.campaigns.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'marketing.campaigns.revenue.full.read': { user: ['public', 'private'], developer: false },
    'marketing.campaigns.revenue.lite.read': { user: ['public', 'private'], developer: false },
    'marketing.campaigns.revenue.read': { portal: ['public', 'private'], developer: false },
    'marketing.campaigns.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
} as const
