export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
} as const

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
} as const
