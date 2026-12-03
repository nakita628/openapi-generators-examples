export const Customkey2SecurityScheme = { in: 'header', name: 'X-2', type: 'apiKey' } as const

export const Customkeys1SecurityScheme = { in: 'header', name: 'X1123', type: 'apiKey' } as const

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' } as const

export const OauthAuthorizeCodeSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://betaapi.digitallocker.gov.in/public/oauth2/1/authorize',
      scopes: {},
      tokenUrl: 'https://betaapi.digitallocker.gov.in/public/oauth2/1/token',
    },
  },
  type: 'oauth2',
} as const

export const OauthsecuritySecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: { default: 'default scope' },
      tokenUrl: 'https://betaapi.digitallocker.gov.in/public/oauth2/1/token',
    },
  },
  type: 'oauth2',
} as const
