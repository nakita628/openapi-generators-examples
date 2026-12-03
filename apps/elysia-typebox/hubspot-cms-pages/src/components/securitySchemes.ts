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
        'cms.pages.landing_pages.read': '',
        'cms.pages.site_pages.read': '',
        content: '',
        marketplace_validation: '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.pages.landing_pages.read': { user: ['public', 'private'], developer: true },
    'cms.pages.site_pages.read': { user: ['public', 'private'], developer: true },
    content: { portal: ['public', 'private'], developer: false },
    marketplace_validation: { developer: true },
  },
} as const
