export const ApiTokenSecurityScheme = {
  description:
    'Like many other API providers, it’s also possible to generate API Tokens to be used (in HTTP Header) for authentication. An API token ties to a Admin with equal or less privileges.\n\n**Notes**:\n* an API token generated for a specific admin has the same privilege as the user\n* an API token will be automatically removed if not used for > 90 days\n\nSSO admins cannot generate these API tokens. Refer Org level API tokens which can have privileges of a specific Org/Site for more information.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
} as const

export const BasicAuthSecurityScheme = {
  description:
    'While our current UI uses Session / Cookie-based authentication, it’s also possible to do Basic Auth.',
  scheme: 'basic',
  type: 'http',
} as const
