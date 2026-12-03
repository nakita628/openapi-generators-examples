export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' } as const

export const ApiKeySecurityScheme = {
  in: 'header',
  name: 'APCA-API-KEY-ID',
  type: 'apiKey',
} as const

export const ApiSecretSecurityScheme = {
  in: 'header',
  name: 'APCA-API-SECRET-KEY',
  type: 'apiKey',
} as const
