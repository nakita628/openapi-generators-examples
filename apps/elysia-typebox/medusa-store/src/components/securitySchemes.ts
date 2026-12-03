export const JwtTokenSecurityScheme = {
  type: 'http',
  'x-displayName': 'JWT Token',
  scheme: 'bearer',
} as const

export const CookieAuthSecurityScheme = {
  type: 'apiKey',
  'x-displayName': 'Cookie Session ID',
  in: 'cookie',
  name: 'connect.sid',
} as const

export const ResetPasswordSecurityScheme = {
  type: 'http',
  'x-displayName': 'Reset Password Token',
  scheme: 'bearer',
  'x-is-auth': false,
} as const
