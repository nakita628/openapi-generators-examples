export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/glass.location': 'View your location',
        'https://www.googleapis.com/auth/glass.timeline': 'View and manage your Glass timeline',
      },
    },
  },
  type: 'oauth2',
} as const

export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 accessCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/glass.location': 'View your location',
        'https://www.googleapis.com/auth/glass.timeline': 'View and manage your Glass timeline',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
