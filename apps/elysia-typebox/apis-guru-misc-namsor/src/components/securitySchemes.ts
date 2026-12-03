export const ApiKeySecurityScheme = {
  description: 'api_key required',
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
} as const
