export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' } as const

export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'token' } as const
