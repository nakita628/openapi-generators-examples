export const PinterestOauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://www.pinterest.com/oauth/',
      tokenUrl: 'https://api.pinterest.com/v5/oauth/token',
      scopes: {
        'ads:read': 'See all of your advertising data, including ads, ad groups, campaigns etc.',
        'ads:write': 'Create, update, or delete ads, ad groups, campaigns etc.',
        'billing:read': 'See all of your billing data, billing profile, etc.',
        'billing:write': 'Create, update, or delete billing data, billing profiles, etc.',
        'biz_access:read': 'See business access data',
        'biz_access:write': 'Create, update, or delete business access data',
        'boards:read': 'See your public boards, including group boards you join',
        'boards:read_secret': 'See your secret boards',
        'boards:write': 'Create, update, or delete your public boards',
        'boards:write_secret': 'Create, update, or delete your secret boards',
        'catalogs:read': 'See all of your catalogs data',
        'catalogs:write': 'Create, update, or delete your catalogs data',
        'msot:write': 'Create measurement source of truth events',
        'pins:read': 'See your public Pins',
        'pins:read_secret': 'See your secret Pins',
        'pins:write': 'Create, update, or delete your public Pins',
        'pins:write_secret': 'Create, update, or delete your secret Pins',
        'user_accounts:read': 'See your user accounts and followers',
        'user_accounts:write': 'Update your user accounts and followers',
      },
    },
  },
} as const

export const ClientCredentialsSecurityScheme = {
  type: 'oauth2',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://api.pinterest.com/v3/oauth/access_token/',
      scopes: {
        'ads:read': 'See all of your advertising data, including ads, ad groups, campaigns etc.',
        'ads:write': 'Create, update, or delete ads, ad groups, campaigns etc.',
        'billing:read': 'See all of your billing data, billing profile, etc.',
        'billing:write': 'Create, update, or delete billing data, billing profiles, etc.',
        'biz_access:read': 'See business access data',
        'biz_access:write': 'Create, update, or delete business access data',
        'boards:read': 'See your public boards, including group boards you join',
        'boards:read_secret': 'See your secret boards',
        'boards:write': 'Create, update, or delete your public boards',
        'boards:write_secret': 'Create, update, or delete your secret boards',
        'catalogs:read': 'See all of your catalogs data',
        'catalogs:write': 'Create, update, or delete your catalogs data',
        'msot:write': 'Create measurement source of truth events',
        'pins:read': 'See your public Pins',
        'pins:read_secret': 'See your secret Pins',
        'pins:write': 'Create, update, or delete your public Pins',
        'pins:write_secret': 'Create, update, or delete your secret Pins',
        'user_accounts:read': 'See your user accounts and followers',
        'user_accounts:write': 'Update your user accounts and followers',
      },
    },
  },
} as const

export const PinterestEmployeeSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description:
    'Internal-only security scheme for employee-authenticated endpoints used by Pinterest internal apps (Command Center, Pinnacle). Requires a valid employee JWT (auth.pinadmin.com) forwarded by the internal app; not available to external developers. Use together with internalAccessOnly.',
} as const

export const ConversionTokenSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description:
    'This security scheme applies to the conversion events endpoint (POST /ad_accounts/{ad_account_id}/events) and SAN endpoints (POST /ad_accounts/{ad_account_id}/san/conversion_events, POST /ad_accounts/{ad_account_id}/san/confirmations). These endpoints require a bearer token generated via Ads Manager (ads.pinterest.com).',
} as const

export const BasicSecurityScheme = { type: 'http', scheme: 'basic' } as const

export const PinterestNotificationAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description:
    'Generic security scheme for vendor-signed webhook/notification requests (e.g. Apple App Store Server Notifications, Adyen webhooks). The concrete verification mechanism (JWS, HMAC, basic auth) is vendor-specific and selected per operation via the @pinterestNotificationAuth decorator; unrelated to OAuth scopes or Pinterest credentials. Use together with @pinterestNotificationAuth.',
} as const
