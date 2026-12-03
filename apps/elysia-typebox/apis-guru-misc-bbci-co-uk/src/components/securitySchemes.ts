export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' } as const

export const BasicSecurityScheme = {
  description: 'Used only by store purchases.',
  scheme: 'basic',
  type: 'http',
} as const
