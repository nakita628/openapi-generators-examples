export const AccessTokenSecurityScheme = {
  in: 'query',
  name: 'access-token',
  type: 'apiKey',
} as const

export const HttpBearerSecurityScheme = {
  bearerFormat: 'JWT',
  scheme: 'bearer',
  type: 'http',
} as const
