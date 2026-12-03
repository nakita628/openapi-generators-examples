export const AccessTokenSecurityScheme = {
  description:
    'This authentication option is deprecated and disabled by default. Set DISABLE_QUERY_AUTH_TOKEN=false temporarily to restore it. Please use AuthorizationHeaderToken instead.',
  in: 'query',
  name: 'access_token',
  type: 'apiKey',
} as const

export const AuthorizationHeaderTokenSecurityScheme = {
  description: 'API tokens must be prepended with "token" followed by a space.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
} as const

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' } as const

export const SudoHeaderSecurityScheme = {
  description: 'Sudo API request as the user provided as the key. Admin privileges are required.',
  in: 'header',
  name: 'Sudo',
  type: 'apiKey',
} as const

export const SudoParamSecurityScheme = {
  description: 'Sudo API request as the user provided as the key. Admin privileges are required.',
  in: 'query',
  name: 'sudo',
  type: 'apiKey',
} as const

export const TOTPHeaderSecurityScheme = {
  description:
    'Must be used in combination with BasicAuth if two-factor authentication is enabled.',
  in: 'header',
  name: 'X-GITEA-OTP',
  type: 'apiKey',
} as const

export const TokenSecurityScheme = {
  description:
    'This authentication option is deprecated and disabled by default. Set DISABLE_QUERY_AUTH_TOKEN=false temporarily to restore it. Please use AuthorizationHeaderToken instead.',
  in: 'query',
  name: 'token',
  type: 'apiKey',
} as const
