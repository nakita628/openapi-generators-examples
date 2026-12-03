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
        'cms.source_code.read': '',
        'cms.source_code.write': '',
        content: '',
        marketplace_validation: '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.source_code.read': { developer: true },
    'cms.source_code.write': { developer: true },
    content: { portal: ['public', 'private'], developer: false },
    marketplace_validation: { developer: true },
  },
} as const
