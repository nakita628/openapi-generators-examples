export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' } as const

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' } as const
