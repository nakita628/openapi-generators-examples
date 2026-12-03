export const KeyAuthSecurityScheme = { type: 'apiKey', in: 'query', name: 'access_token' } as const

export const AuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'Authorization' } as const
