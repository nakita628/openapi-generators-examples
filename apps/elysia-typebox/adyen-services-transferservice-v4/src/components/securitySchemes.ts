export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' } as const

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' } as const

export const ClientKeySecurityScheme = { type: 'apiKey', name: 'clientKey', in: 'query' } as const
