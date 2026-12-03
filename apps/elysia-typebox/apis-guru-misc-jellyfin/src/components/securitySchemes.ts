export const CustomAuthenticationSecurityScheme = {
  description: 'API key header parameter',
  in: 'header',
  name: 'X-Emby-Authorization',
  type: 'apiKey',
} as const
