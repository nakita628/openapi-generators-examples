export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/vault/payment-tokens/readwrite':
          'Manage payment instruments',
        'https://uri.paypal.com/services/vault/payment-tokens/read':
          'Permission to only read from vault',
        'https://uri.paypal.com/services/vault/customers/read':
          'Permission to read customer information.',
        'https://uri.paypal.com/services/vault/customers/readwrite':
          'Permission to create/update customer information.',
      },
    },
  },
} as const
