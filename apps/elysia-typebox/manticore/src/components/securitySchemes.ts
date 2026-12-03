export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'HTTP Basic authentication with a Manticore user name and password. Required for `POST /token` when authentication and authorization is enabled.\n',
} as const

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Bearer authentication. The token is returned by the `POST /token` endpoint.\n',
} as const
