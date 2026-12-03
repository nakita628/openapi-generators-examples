export const BearerHeaderSecurityScheme = {
  description: 'Generate an API key in settings -> api keys',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
} as const
