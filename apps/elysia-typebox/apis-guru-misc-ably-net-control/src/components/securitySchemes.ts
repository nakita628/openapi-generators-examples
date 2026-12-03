export const BearerAuthSecurityScheme = {
  description:
    'Control API uses bearer authentication. You need to generate an access token for use with this API. More details can be found in the <a href="https://ably.com/documentation/control-api/#authentication">Ably documentation</a>.',
  scheme: 'bearer',
  type: 'http',
} as const
