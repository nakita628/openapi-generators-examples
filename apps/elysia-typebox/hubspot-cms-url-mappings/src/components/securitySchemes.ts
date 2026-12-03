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
      scopes: { 'cms.url_redirects.read': '', 'cms.url_redirects.write': '', content: '' },
    },
  },
  'x-hubspot-app-availability': {
    'cms.url_redirects.read': { portal: ['public', 'private'], developer: false },
    'cms.url_redirects.write': { portal: ['public', 'private'], developer: false },
    content: { portal: ['public', 'private'], developer: false },
  },
} as const
