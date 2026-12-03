export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'API Key access',
  scheme: 'bearer',
  type: 'http',
} as const

export const Oauth2SecurityScheme = {
  openIdConnectUrl: 'http://localhost:3000/.well-known/openid-configuration',
  type: 'openIdConnect',
} as const
