export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Pass your API key as the Bearer token. See [Authentication](/api/introduction#authentication).',
} as const

export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'Pass your API key as the username and leave the password blank. See [Authentication](/api/introduction#authentication).',
} as const
