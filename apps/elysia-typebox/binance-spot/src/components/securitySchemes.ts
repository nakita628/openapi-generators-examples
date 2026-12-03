export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
} as const
