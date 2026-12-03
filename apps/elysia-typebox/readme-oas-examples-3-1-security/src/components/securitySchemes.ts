export const ApiKeyCookieSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'api_key',
  description:
    'An API key that will be supplied in a named cookie. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#security-scheme-object',
} as const

export const ApiKeyHeaderSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-API-KEY',
  description:
    'An API key that will be supplied in a named header. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#security-scheme-object',
} as const

export const ApiKeyQuerySecurityScheme = {
  type: 'apiKey',
  in: 'query',
  name: 'apiKey',
  description:
    'An API key that will be supplied in a named query parameter. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#security-scheme-object',
} as const

export const BasicSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    "Basic auth that takes a base64'd combination of `user:password`. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#basic-authentication-sample",
} as const

export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'A bearer token that will be supplied within an `Authentication` header as `bearer <token>`. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#basic-authentication-sample',
} as const

export const BearerJwtSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    'A bearer token that will be supplied within an `Authentication` header as `bearer <token>`. In this case, the format of the token is specified as JWT. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#jwt-bearer-sample',
} as const

export const MutualTLSSecurityScheme = {
  type: 'mutualTLS',
  description:
    'Requires a specific mutual TLS certificate to use when making a HTTP request. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#fixed-fields-23',
} as const

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'An OAuth 2 security flow. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#fixed-fields-23',
  flows: {
    authorizationCode: {
      authorizationUrl: 'http://example.com/oauth/dialog',
      tokenUrl: 'http://example.com/oauth/token',
      scopes: { 'write:things': 'Add things to your account' },
    },
    clientCredentials: {
      tokenUrl: 'http://example.com/oauth/token',
      scopes: { 'write:things': 'Add things to your account' },
    },
    implicit: {
      authorizationUrl: 'http://example.com/oauth/dialog',
      scopes: { 'write:things': 'Add things to your account' },
    },
    password: {
      tokenUrl: 'http://example.com/oauth/token',
      scopes: { 'write:things': 'Add things to your account' },
    },
  },
} as const

export const Oauth2AuthorizationCodeSecurityScheme = {
  type: 'oauth2',
  description:
    'An OAuth 2 security flow that only supports the `authorizationCode` flow type. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#oauth-flows-object',
  flows: {
    authorizationCode: {
      authorizationUrl: 'http://alt.example.com/oauth/dialog',
      tokenUrl: 'http://alt.example.com/oauth/token',
      scopes: { 'write:things': 'Add things to your account' },
    },
  },
} as const

export const Oauth2ClientCredentialsSecurityScheme = {
  type: 'oauth2',
  description:
    'An OAuth 2 security flow that only supports the `clientCredentials` flow type. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#oauth-flows-object',
  flows: {
    clientCredentials: {
      tokenUrl: 'http://alt.example.com/oauth/token',
      scopes: { 'write:things': 'Add things to your account' },
    },
  },
} as const

export const Oauth2ImplicitSecurityScheme = {
  type: 'oauth2',
  description:
    'An OAuth 2 security flow that only supports the `implicit` flow type. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#oauth-flows-object',
  flows: {
    implicit: {
      authorizationUrl: 'http://alt.example.com/oauth/dialog',
      scopes: { 'write:things': 'Add things to your account' },
    },
  },
} as const

export const Oauth2PasswordSecurityScheme = {
  type: 'oauth2',
  description:
    'An OAuth 2 security flow that only supports the `password` flow type. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#oauth-flows-object',
  flows: {
    password: {
      tokenUrl: 'http://alt.example.com/oauth/token',
      scopes: { 'write:things': 'Add things to your account' },
    },
  },
} as const

export const OpenIdConnectSecurityScheme = {
  type: 'openIdConnect',
  openIdConnectUrl: 'https://example.com/.well-known/openid-configuration',
  description:
    'OpenAPI authentication. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#fixed-fields-23',
} as const
