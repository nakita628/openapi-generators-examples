export const ApiKeySecurityScheme = {
  description: 'One of your API keys',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
} as const

export const UserIdSecurityScheme = {
  description: 'Your user ID',
  in: 'header',
  name: 'user-id',
  type: 'apiKey',
} as const
