export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'e.g. Authorization: ApiKey base64AccessApiKey',
} as const

export const SecretTokenSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Secret token',
} as const
