export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.edit':
          'Edit Google Analytics management entities',
        'https://www.googleapis.com/auth/analytics.manage.users':
          'Manage Google Analytics Account users by email address',
        'https://www.googleapis.com/auth/analytics.manage.users.readonly':
          'View Google Analytics user permissions',
        'https://www.googleapis.com/auth/analytics.provision':
          'Create a new Google Analytics account along with its default property and view',
        'https://www.googleapis.com/auth/analytics.readonly': 'View your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.user.deletion':
          'Manage Google Analytics user deletion requests',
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
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.edit':
          'Edit Google Analytics management entities',
        'https://www.googleapis.com/auth/analytics.manage.users':
          'Manage Google Analytics Account users by email address',
        'https://www.googleapis.com/auth/analytics.manage.users.readonly':
          'View Google Analytics user permissions',
        'https://www.googleapis.com/auth/analytics.provision':
          'Create a new Google Analytics account along with its default property and view',
        'https://www.googleapis.com/auth/analytics.readonly': 'View your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.user.deletion':
          'Manage Google Analytics user deletion requests',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
