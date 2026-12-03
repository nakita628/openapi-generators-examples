export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'API key needed to access this API',
} as const

export const BearerTokenSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'API key needed to access this API, in Bearer token format',
} as const
