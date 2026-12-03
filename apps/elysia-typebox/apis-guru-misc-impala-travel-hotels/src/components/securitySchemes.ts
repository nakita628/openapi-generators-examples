export const APIKeyAuthenticationSecurityScheme = {
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
} as const

export const PaymentAuthSecurityScheme = {
  bearerFormat: 'JWT',
  scheme: 'bearer',
  type: 'http',
} as const
