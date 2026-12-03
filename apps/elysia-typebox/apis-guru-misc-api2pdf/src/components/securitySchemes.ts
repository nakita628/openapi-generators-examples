export const HeaderApiKeySecurityScheme = {
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
} as const

export const QueryApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' } as const
