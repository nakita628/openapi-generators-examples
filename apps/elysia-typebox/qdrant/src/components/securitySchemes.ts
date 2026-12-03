export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api-key',
  description: 'Authorization key, either read-write or read-only',
} as const

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' } as const
