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
        'cms.domains.read': '',
        'cms.domains.write': '',
        'cms.knowledge_base.settings.read': '',
        'cms.knowledge_base.settings.write': '',
        content: '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.domains.read': { portal: ['public', 'private'], developer: true },
    'cms.domains.write': { portal: ['public', 'private'], developer: false },
    'cms.knowledge_base.settings.read': { portal: ['public', 'private'], developer: false },
    'cms.knowledge_base.settings.write': { portal: ['public', 'private'], developer: false },
    content: { portal: ['public', 'private'], developer: false },
  },
} as const
