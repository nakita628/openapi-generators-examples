export const ApiKeyAuthSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-N8N-API-KEY' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'n8n-auth' }
