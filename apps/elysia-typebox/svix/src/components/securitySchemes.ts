export const HTTPBearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'HTTP Bearer token passed in the `Authorization` header',
} as const
