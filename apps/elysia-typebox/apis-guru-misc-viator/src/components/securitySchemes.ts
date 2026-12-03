export const APIKeySecurityScheme = { in: 'header', name: 'exp-api-key', type: 'apiKey' } as const

export const LegacyAPIKeySecurityScheme = { in: 'query', name: 'apiKey', type: 'apiKey' } as const
