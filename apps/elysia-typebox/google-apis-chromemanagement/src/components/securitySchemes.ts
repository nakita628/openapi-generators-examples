export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/chrome.management.appdetails.readonly':
          'See detailed information about apps installed on Chrome browsers and devices managed by your organization',
        'https://www.googleapis.com/auth/chrome.management.reports.readonly':
          'See reports about devices and Chrome browsers managed within your organization',
        'https://www.googleapis.com/auth/chrome.management.telemetry.readonly':
          'See basic device and telemetry information collected from Chrome OS devices or users managed within your organization',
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
        'https://www.googleapis.com/auth/chrome.management.appdetails.readonly':
          'See detailed information about apps installed on Chrome browsers and devices managed by your organization',
        'https://www.googleapis.com/auth/chrome.management.reports.readonly':
          'See reports about devices and Chrome browsers managed within your organization',
        'https://www.googleapis.com/auth/chrome.management.telemetry.readonly':
          'See basic device and telemetry information collected from Chrome OS devices or users managed within your organization',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
