export const ApiKeySecurityScheme = {
  description:
    'The API key should be passed in the request headers as `api-key` for authentication.',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
} as const

export const PartnerKeySecurityScheme = {
  description:
    'The partner key should be passed in the request headers as `partner-key` along with `api-key` pair for successful authentication of partner (Optional).',
  in: 'header',
  name: 'partner-key',
  type: 'apiKey',
} as const
