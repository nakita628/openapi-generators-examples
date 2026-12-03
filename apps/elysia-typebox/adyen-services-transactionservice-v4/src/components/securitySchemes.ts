export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' } as const

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' } as const
