export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'data_integration.data_source.file.read':
          'Read access to data_integration file data sources.',
        'data_integration.data_source.file.write':
          'Write access to data_integration file data sources.',
      },
    },
  },
} as const

export const PrivateAppsSecurityScheme = {
  type: 'apiKey',
  name: 'private-app',
  in: 'header',
} as const
