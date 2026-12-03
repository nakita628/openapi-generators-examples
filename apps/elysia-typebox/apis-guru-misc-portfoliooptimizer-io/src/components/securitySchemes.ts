export const ApiKeyAuthSecurityScheme = {
  description:
    'An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n',
  in: 'header',
  name: 'X-API-Key',
  type: 'apiKey',
} as const
