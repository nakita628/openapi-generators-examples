export const BasicSecurityScheme = { scheme: 'basic', type: 'http' } as const

export const CustomerAccessCodeSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.shutterstock.com/oauth/authorize',
      scopes: {
        'collections.edit':
          'Grant the ability to create new collections, edit a collection, and modify the contents of a collection',
        'collections.view': 'Grant read-only access to a collection and its contents.',
        'licenses.create': 'Grant the ability to download and license media on behalf of the user.',
        'licenses.view': "Grant read-only access to a user's licenses.",
        'purchases.view': "Grant read-only access to a user's purchase history.",
        'user.view': '*Originally missing*',
      },
      tokenUrl: 'https://api.shutterstock.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
  'x-shutterstock-realm': 'customer',
} as const
