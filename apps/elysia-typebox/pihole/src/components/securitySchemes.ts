export const QuerySidSecurityScheme = { type: 'apiKey', in: 'query', name: 'sid' } as const

export const CookieSidSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'sid' } as const

export const HeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'sid' } as const

export const XHeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-FTL-SID' } as const

export const QueryPasswordSecurityScheme = {
  type: 'apiKey',
  in: 'query',
  name: 'password',
} as const
