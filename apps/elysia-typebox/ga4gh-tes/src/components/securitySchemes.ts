export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
} as const

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' } as const
