export const PaylocityAuthSecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: { WebLinkAPI: 'Web Link Api' },
      tokenUrl: 'https://api.paylocity.com/IdentityServer/connect/token',
    },
  },
  type: 'oauth2',
} as const
