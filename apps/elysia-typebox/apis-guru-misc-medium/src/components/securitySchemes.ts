export const ApiHostSecurityScheme = {
  in: 'header',
  name: 'x-rapidapi-host',
  type: 'apiKey',
} as const

export const ApiKeySecurityScheme = {
  in: 'header',
  name: 'x-rapidapi-key',
  type: 'apiKey',
} as const
