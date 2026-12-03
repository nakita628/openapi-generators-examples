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
        'analytics.behavioral_events.send': '',
        'behavioral_events.event_definitions.read_write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'analytics.behavioral_events.send': { portal: ['public', 'private'], developer: false },
    'behavioral_events.event_definitions.read_write': {
      portal: ['public', 'private'],
      developer: false,
    },
  },
} as const
