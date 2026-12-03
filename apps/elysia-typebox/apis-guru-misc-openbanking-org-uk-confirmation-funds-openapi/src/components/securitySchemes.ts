export const PSUOAuth2SecuritySecurityScheme = {
  description:
    'OAuth flow, it is required when the PSU needs to perform SCA with the ASPSP when a TPP wants to access an ASPSP resource owned by the PSU',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://authserver.example/authorization',
      scopes: { fundsconfirmations: 'Funds confirmation entitlement' },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
} as const

export const TPPOAuth2SecuritySecurityScheme = {
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      scopes: { fundsconfirmations: 'Funds confirmation entitlement' },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
} as const
