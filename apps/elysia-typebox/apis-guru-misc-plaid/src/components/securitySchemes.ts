export const ClientIdSecurityScheme = {
  in: 'header',
  name: 'PLAID-CLIENT-ID',
  type: 'apiKey',
} as const

export const PlaidVersionSecurityScheme = {
  in: 'header',
  name: 'Plaid-Version',
  type: 'apiKey',
} as const

export const SecretSecurityScheme = { in: 'header', name: 'PLAID-SECRET', type: 'apiKey' } as const
