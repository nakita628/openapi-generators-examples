export const VtexIdclientAutCookieSecurityScheme = {
  in: 'header',
  name: 'VtexIdclientAutCookie',
  type: 'apiKey',
} as const

export const AppKeySecurityScheme = {
  in: 'header',
  name: 'X-VTEX-API-AppKey',
  type: 'apiKey',
} as const

export const AppTokenSecurityScheme = {
  in: 'header',
  name: 'X-VTEX-API-AppToken',
  type: 'apiKey',
} as const
