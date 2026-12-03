export const BearerTokenSecurityScheme = { scheme: 'bearer', type: 'http' } as const

export const QueryTokenSecurityScheme = { in: 'query', name: 'token', type: 'apiKey' } as const
