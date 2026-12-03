export const Oauth2SecurityScheme = {
  description: 'OAuth2.0 Authorization for the EtMDB API',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://etmdb.com/api/oauth/authorize/',
      scopes: {
        admin: 'Grants read and write access to administrative information',
        groups: 'Grants access to groups',
        read: 'Grants read access',
        write: 'Grants write access',
      },
      tokenUrl: 'https://etmdb.com/api/oauth/token/',
    },
  },
  type: 'oauth2',
} as const
