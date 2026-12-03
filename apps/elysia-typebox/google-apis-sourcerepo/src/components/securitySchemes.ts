export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/source.full_control':
          'Manage your source code repositories',
        'https://www.googleapis.com/auth/source.read_only':
          'View the contents of your source code repositories',
        'https://www.googleapis.com/auth/source.read_write':
          'Manage the contents of your source code repositories',
      },
    },
  },
  type: 'oauth2',
} as const

export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/source.full_control':
          'Manage your source code repositories',
        'https://www.googleapis.com/auth/source.read_only':
          'View the contents of your source code repositories',
        'https://www.googleapis.com/auth/source.read_write':
          'Manage the contents of your source code repositories',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
