export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' } as const

export const BearerAuthSecurityScheme = {
  bearerFormat: 'JWT',
  scheme: 'bearer',
  type: 'http',
} as const
