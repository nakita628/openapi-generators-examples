export const BasicSecurityScheme = {
  description: 'username and password',
  scheme: 'basic',
  type: 'http',
} as const

export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' } as const
