export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/reporting/search/read': 'Transactions Search',
        'https://uri.paypal.com/services/reporting/balances/read': 'List Balances',
      },
    },
  },
} as const
