export const AccountAuthSecurityScheme = {
  description: 'Account JWT token',
  flows: {
    password: {
      scopes: {
        Catalog: 'Access all read only content',
        Commerce: 'Perform account level transactions',
        Playback: 'Allow playback of restricted content',
        Settings: 'Modify account settings',
      },
      tokenUrl: '/account/authorization',
    },
  },
  type: 'oauth2',
} as const

export const ProfileAuthSecurityScheme = {
  description: 'Profile JWT token',
  flows: {
    password: {
      scopes: { Catalog: 'Modify profile preferences and activity (bookmarks, watch list)' },
      tokenUrl: '/account/profile/authorization',
    },
  },
  type: 'oauth2',
} as const

export const ResetPasswordAuthSecurityScheme = {
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
} as const

export const VerifyEmailAuthSecurityScheme = {
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
} as const
