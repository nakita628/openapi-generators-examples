export const ApiKeySecurityScheme = {
  description: 'Subscribers only',
  in: 'header',
  name: 'Authorization-Token',
  type: 'apiKey',
} as const
