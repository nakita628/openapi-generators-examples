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
      scopes: { 'commerce.payment_accounts.read': '', 'cpq.quotes.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'commerce.payment_accounts.read': { portal: ['public'], user: ['public'], developer: false },
    'cpq.quotes.write': { portal: ['public'], user: ['public'], developer: false },
  },
} as const
