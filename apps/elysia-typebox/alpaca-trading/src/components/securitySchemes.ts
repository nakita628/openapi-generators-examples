export const APIKeySecurityScheme = {
  description: '',
  in: 'header',
  name: 'APCA-API-KEY-ID',
  type: 'apiKey',
} as const

export const APISecretSecurityScheme = {
  description: '',
  in: 'header',
  name: 'APCA-API-SECRET-KEY',
  type: 'apiKey',
} as const
