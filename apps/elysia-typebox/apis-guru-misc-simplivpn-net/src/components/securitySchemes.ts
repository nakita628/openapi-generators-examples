export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
} as const
