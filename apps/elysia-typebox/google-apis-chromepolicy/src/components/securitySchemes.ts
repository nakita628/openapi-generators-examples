export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/chrome.management.policy':
          'See, edit, create or delete policies applied to Chrome OS and Chrome Browsers managed within your organization',
        'https://www.googleapis.com/auth/chrome.management.policy.readonly':
          'See policies applied to Chrome OS and Chrome Browsers managed within your organization',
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
        'https://www.googleapis.com/auth/chrome.management.policy':
          'See, edit, create or delete policies applied to Chrome OS and Chrome Browsers managed within your organization',
        'https://www.googleapis.com/auth/chrome.management.policy.readonly':
          'See policies applied to Chrome OS and Chrome Browsers managed within your organization',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
