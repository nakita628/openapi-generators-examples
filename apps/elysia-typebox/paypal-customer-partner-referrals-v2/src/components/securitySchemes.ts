export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/customer/partner': 'Manage seller resources.',
        'https://uri.paypal.com/services/customer/partner-referrals/readwrite':
          'Manage external referral data with PayPal',
        'https://uri.paypal.com/services/customer/partner-referrals':
          'Manage referral data shared by Partner with PayPal. To be used by only internal apps',
      },
    },
  },
} as const
