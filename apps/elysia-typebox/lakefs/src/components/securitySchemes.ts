export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' } as const

export const JwtTokenSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
} as const

export const CookieAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'internal_auth_session',
} as const
