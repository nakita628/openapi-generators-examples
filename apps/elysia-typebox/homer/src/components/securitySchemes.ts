export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
} as const

export const AuthTokenHeaderSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Auth-Token',
} as const
