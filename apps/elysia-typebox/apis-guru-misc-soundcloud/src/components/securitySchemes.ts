export const AuthHeaderSecurityScheme = {
  description: 'The string "OAuth" followed by the user’s token: OAuth ACCESS_TOKEN',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
} as const

export const ClientIdSecurityScheme = {
  description: 'Your product key. This is not the same as the API key used for most requests',
  in: 'query',
  name: 'client_id',
  type: 'apiKey',
} as const
