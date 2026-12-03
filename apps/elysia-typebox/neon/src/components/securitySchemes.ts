export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'The Neon API requires an API key to authorize your requests, which you can enter below.\nRefer to our documentation to find out how to generate and use [API keys](https://neon.tech/docs/manage/api-keys).\n',
} as const

export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'zenith' } as const

export const TokenCookieAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'keycloak_token',
} as const
