export const ApiKeySecurityScheme = {
  in: 'header',
  name: 'X-APISETU-APIKEY',
  type: 'apiKey',
} as const

export const ClientIdSecurityScheme = {
  in: 'header',
  name: 'X-APISETU-CLIENTID',
  type: 'apiKey',
} as const
