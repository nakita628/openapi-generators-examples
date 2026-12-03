export const DigestAuthSecurityScheme = { scheme: 'digest', type: 'http' } as const

export const ServiceAccountsSecurityScheme = {
  description:
    'Learn more about [Service Accounts](https://www.mongodb.com/docs/atlas/api/service-accounts-overview).',
  flows: {
    clientCredentials: { scopes: {}, tokenUrl: 'https://cloud.mongodb.com/api/oauth/token' },
  },
  type: 'oauth2',
} as const
