export const BearerAuthSecurityScheme = {
  bearerFormat: 'token',
  scheme: 'bearer',
  type: 'http',
} as const

export const HttpBasicSecurityScheme = { scheme: 'basic', type: 'http' } as const
