export const ApiKeySecurityScheme = {
  bearerFormat: 'API Key',
  description: 'API key authentication using Bearer token',
  scheme: 'bearer',
  type: 'http',
} as const

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' } as const

export const JwtRefreshSecurityScheme = {
  bearerFormat: 'JWT',
  scheme: 'bearer',
  type: 'http',
} as const
