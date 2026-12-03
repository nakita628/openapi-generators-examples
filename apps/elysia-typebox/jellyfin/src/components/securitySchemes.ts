export const CustomAuthenticationSecurityScheme = {
  type: 'apiKey',
  description: 'API key header parameter',
  name: 'Authorization',
  in: 'header',
} as const
