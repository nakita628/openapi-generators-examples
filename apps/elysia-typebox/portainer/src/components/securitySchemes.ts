export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' } as const

export const JwtSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' } as const
