export const DashboardUserContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
} as const

export const BearerUserContextAuthSecurityScheme = {
  type: 'http',
  description:
    'Bearer token. The gateway validates the token and forwards authenticated user context to the dashboard.',
  scheme: 'bearer',
} as const

export const DashboardUserOrServiceAccountContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
} as const

export const DashboardContextAuthSecurityScheme = {
  type: 'apiKey',
  description:
    'Public API key. The gateway validates the key and forwards authenticated user context to the dashboard.',
  name: 'x-api-key',
  in: 'header',
} as const

export const AdminApiKeySecurityScheme = {
  type: 'http',
  description:
    'Admin-scoped API key passed as a bearer token. Standard workspace/inference API keys are rejected.',
  scheme: 'bearer',
} as const

export const ApiKeySecurityScheme = { type: 'http', scheme: 'bearer' } as const
