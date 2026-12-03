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
      scopes: { 'automation.email_templates.read': '', 'automation.email_templates.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'automation.email_templates.read': { user: ['public', 'private'], developer: false },
    'automation.email_templates.write': { user: ['public', 'private'], developer: false },
  },
} as const
