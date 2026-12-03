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
      scopes: {},
    },
  },
} as const

export const PrivateAppsSecurityScheme = {
  type: 'apiKey',
  name: 'private-app',
  in: 'header',
} as const

export const PrivateAppsLegacySecurityScheme = {
  type: 'apiKey',
  name: 'private-app-legacy',
  in: 'header',
} as const
