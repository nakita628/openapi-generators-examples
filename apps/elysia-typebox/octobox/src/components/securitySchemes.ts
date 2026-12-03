export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' } as const

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-Octobox-API',
} as const
