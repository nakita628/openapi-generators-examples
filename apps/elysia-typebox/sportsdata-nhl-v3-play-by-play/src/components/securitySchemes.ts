export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
} as const

export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' } as const
