export const BearerAuthSecurityScheme = {
  type: 'http',
  'x-fern-audiences': ['public'],
  scheme: 'bearer',
  'x-fern-bearer': { env: 'CO_API_KEY' },
} as const
