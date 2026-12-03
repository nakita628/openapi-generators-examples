export const TokenAuthSecurityScheme = {
  description:
    'Header should be of the format `authorization: aivenv1 <TOKEN>`. Tokens can be obtained from [your Aiven profile page](https://console.aiven.io/profile/auth)',
  scheme: 'bearer',
  type: 'http',
} as const

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'OAuth2 security scheme',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://console.aiven.io/oauth/authorize',
      tokenUrl: 'https://api.aiven.io/v1/oauth2/token',
      scopes: {
        all: 'Provide full access to the API',
        accounts: 'Allow enumerating and reading accounts configuration',
        'accounts:read': 'Allow modifying account configuration',
        'accounts:write': 'Provides full access to authentication related API',
        authentication: 'Provides full access to authentication related API',
        'authentication:read':
          'Allow reading authentication related configuration on resources (user profile, accounts)',
        'authentication:write':
          'Allow modifying authentication related configurations on resources (user profile, accounts)',
        billing: 'Provide full access to billing APIs',
        'billing:read': 'Allow reading billing information and configuration',
        'billing:write': 'Allow writing billing configuration',
        payments: 'Provide full access to payment method APIs',
        'payments:read': 'Allow reading the payment method configurations',
        'payments:write': 'Allows writing payment method configuration',
        privatelink: 'Provide full access to private link APIs',
        'privatelink:read': 'Allow enumerating and reading private link items and configurations',
        'privatelink:write': 'Allow writing (creating, modifying, deleting) private link items',
        projects: 'Provide full access to projects APIs',
        'projects:read': 'Allow enumerating projects and reading their configuration',
        'projects:write': 'Allow writing (creating, modifying, deleting) projects',
        scim: 'Provide full access to SCIM operations',
        'scim:read': 'Allow reading SCIM endpoints',
        'scim:write': 'Allow writing (modifying) SCIM endpoints',
        services: 'Provide full access to services APIs',
        'services:read': 'Allow enumerating services and reading their configuration',
        'services:write': 'Allow writing (creating, modifying, deleting) services',
        static_ips: 'Provide full access to static IPs APIs',
        'static_ips:read': 'Allow enumerating and reading static IP items and configurations',
        'static_ips:write': 'Allow writing (creating, modifying, deleting) static IP items',
        user: 'Provide full access to user profile APIs',
        'user:read': 'Allow reading user profile and configuration',
        'user:write': 'Allow writing (modifying) user profile and configuration',
      },
    },
  },
} as const
