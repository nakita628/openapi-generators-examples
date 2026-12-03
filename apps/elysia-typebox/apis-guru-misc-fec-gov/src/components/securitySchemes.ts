export const ApiKeyHeaderAuthSecurityScheme = {
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
} as const

export const ApiKeyQueryAuthSecurityScheme = {
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
} as const

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' } as const
