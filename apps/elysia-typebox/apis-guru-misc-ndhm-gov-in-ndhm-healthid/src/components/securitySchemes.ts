export const AuthorizationSecurityScheme = {
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
} as const

export const XHIPIDSecurityScheme = { in: 'header', name: 'X-HIP-ID', type: 'apiKey' } as const
