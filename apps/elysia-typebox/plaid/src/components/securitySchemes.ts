export const ClientIdSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'PLAID-CLIENT-ID',
} as const

export const SecretSecurityScheme = { type: 'apiKey', in: 'header', name: 'PLAID-SECRET' } as const

export const PlaidVersionSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Plaid-Version',
} as const

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'The Plaid API supports client credentials, authorization code, and custom delegation flows.',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://api.plaid.com/oauth2/apiv2/token',
      scopes: {
        'cra:read': 'Read CRA report data.',
        'user:write': 'Write user data.',
        'item:read': 'Read Item data.',
        'link:read': 'Read Link session results.',
        'link:write': 'Create Link tokens.',
        'item:write': 'Exchange a public token for an access token.',
        'auth:read': 'Read Auth data.',
        'accounts:read': 'Read account data.',
        'identity:read': 'Read Identity data.',
        'transactions:read': 'Read Transactions data.',
        'identity_verification:read': 'Read Identity Verification data.',
        'identity_verification:write': 'Create and retry Identity Verifications.',
        'issues:read': 'Read institution issue data.',
        'issues:write': 'Manage institution issue subscriptions.',
      },
    },
  },
} as const
