export const ApiKeySecurityScheme = {
  description: 'Api key',
  in: 'header',
  name: 'X-Tyk-Authorization',
  type: 'apiKey',
} as const
