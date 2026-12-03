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
      scopes: { 'origins.ip_ranges.webhook.read': '', 'origins.ip_ranges.webhook.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'origins.ip_ranges.webhook.read': { portal: ['private'], developer: false },
    'origins.ip_ranges.webhook.write': { portal: ['private'], developer: false },
  },
} as const
