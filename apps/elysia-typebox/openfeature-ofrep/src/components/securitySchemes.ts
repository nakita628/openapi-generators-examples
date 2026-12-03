export const BearerAuthSecurityScheme = {
  description:
    'Optional Bearer token authentication. If supported by the flag management system, \nclients can authenticate using a Bearer token in the `Authorization` header following \nthe format: `Authorization: Bearer <token>`.\n',
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
} as const

export const ApiKeyAuthSecurityScheme = {
  description:
    'Optional API key authentication. If supported by the flag management system, clients \ncan authenticate by providing an API key in the `X-API-Key` header.\n',
  type: 'apiKey',
  in: 'header',
  name: 'X-API-Key',
} as const
