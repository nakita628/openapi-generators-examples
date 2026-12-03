export const CookieAuthSecurityScheme = {
  type: 'apiKey',
  name: 'connect.sid',
  in: 'cookie',
} as const

export const ApiKeySecurityScheme = { type: 'apiKey', in: 'header', name: 'X-Api-Key' } as const
