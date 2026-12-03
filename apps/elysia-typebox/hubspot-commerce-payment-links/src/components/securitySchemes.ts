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
        'commerce.payment_links.delete': '',
        'commerce.payment_links.read': '',
        'commerce.payment_links.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'commerce.payment_links.delete': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'commerce.payment_links.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'commerce.payment_links.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
} as const
