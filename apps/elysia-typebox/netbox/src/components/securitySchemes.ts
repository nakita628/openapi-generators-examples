export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'sessionid' } as const

export const TokenAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: '`Token <token>` (v1) or `Bearer <key>.<token>` (v2)',
} as const
