export const AuthorizationHeaderSecurityScheme = {
  description: 'Enter the token with the `apikey ` prefix, e.g. "apikey abcde12345".',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
} as const

export const QueryParameterSecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' } as const
