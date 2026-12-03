export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'Basic Authentication using an [API key](https://www.ably.io/documentation/core-features/authentication#basic-authentication).',
} as const

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Token Authentication using an [Ably Token](https://www.ably.io/documentation/core-features/authentication#basic-authentication), or optionally an [Ably JWT](https://www.ably.io/documentation/core-features/authentication#ably-jwt-process).',
} as const
