export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/display-video':
          'Create, see, edit, and permanently delete your Display & Video 360 entities and reports',
        'https://www.googleapis.com/auth/display-video-mediaplanning':
          'Create, see, and edit Display & Video 360 Campaign entities and see billing invoices',
        'https://www.googleapis.com/auth/display-video-user-management':
          'Private Service: https://www.googleapis.com/auth/display-video-user-management',
        'https://www.googleapis.com/auth/doubleclickbidmanager':
          'View and manage your reports in DoubleClick Bid Manager',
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
        'https://www.googleapis.com/auth/display-video':
          'Create, see, edit, and permanently delete your Display & Video 360 entities and reports',
        'https://www.googleapis.com/auth/display-video-mediaplanning':
          'Create, see, and edit Display & Video 360 Campaign entities and see billing invoices',
        'https://www.googleapis.com/auth/display-video-user-management':
          'Private Service: https://www.googleapis.com/auth/display-video-user-management',
        'https://www.googleapis.com/auth/doubleclickbidmanager':
          'View and manage your reports in DoubleClick Bid Manager',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
