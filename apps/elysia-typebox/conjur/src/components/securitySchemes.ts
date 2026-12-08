export const BasicAuthSecurityScheme = {
  description:
    'Basic authentication with Conjur username and password (users only)\nor API key (hosts and users).\n',
  type: 'http',
  scheme: 'basic',
} as const

export const ConjurAuthSecurityScheme = {
  description: 'Conjur access token in `Token token=<base64_encoded_token>` format.',
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
} as const

export const ConjurKubernetesMutualTlsSecurityScheme = {
  description:
    'Conjur Kubernetes authenticator mutual TLS authentication.\nTo authenticate using this method, you must provide a trusted client\ncertificate\n',
  type: 'http',
  scheme: 'mutual',
} as const
