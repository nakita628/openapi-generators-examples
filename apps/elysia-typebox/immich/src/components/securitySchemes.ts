export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' } as const

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  in: 'header',
  scheme: 'Bearer',
  type: 'http',
} as const

export const CookieSecurityScheme = {
  in: 'cookie',
  name: 'immich_access_token',
  type: 'apiKey',
} as const
