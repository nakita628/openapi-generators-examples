export const BasicAuthSecurityScheme = {
  description:
    'Basic Authentication using an [API key](https://www.ably.io/documentation/core-features/authentication#basic-authentication).',
  scheme: 'basic',
  type: 'http',
} as const

export const BearerAuthSecurityScheme = {
  description:
    'Token Authentication using an [Ably Token](https://www.ably.io/documentation/core-features/authentication#basic-authentication), or optionally an [Ably JWT](https://www.ably.io/documentation/core-features/authentication#ably-jwt-process).',
  scheme: 'bearer',
  type: 'http',
} as const
