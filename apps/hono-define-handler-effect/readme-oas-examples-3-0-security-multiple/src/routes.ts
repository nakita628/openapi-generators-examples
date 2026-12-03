import { defineHandler } from 'hono/factory'

export const ApiKeyCookieSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'api_key',
  description:
    'An API key that will be supplied in a named cookie. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-scheme-object',
}
export const ApiKeyHeaderSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-API-KEY',
  description:
    'An API key that will be supplied in a named header. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-scheme-objec',
}
export const ApiKeyQuerySecurityScheme = {
  type: 'apiKey',
  in: 'query',
  name: 'apiKey',
  description:
    'An API key that will be supplied in a named query parameter. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-scheme-objec',
}
export const BasicSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    "Basic auth that takes a base64'd combination of `user:password`. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample",
}
export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'A bearer token that will be supplied within an `Authentication` header as `bearer <token>`. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
}
export const BearerJwtSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    'A special kind of bearer token that will be supplied within an `Authentication` header as `<bearerFormat> <token>` (and in this case `jwt <token>`). https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#jwt-bearer-sample',
}
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'An OAuth 2 security flow. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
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
}
export const Oauth2AlternateSecurityScheme = {
  type: 'oauth2',
  description:
    'An alternate OAuth 2 security flow. Functions identially to the other `oauth2` scheme, just with alternate URLs to authenticate against. https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  flows: {
    implicit: {
      authorizationUrl: 'http://alt.example.com/oauth/dialog',
      scopes: { 'write:things': 'Add things to your account' },
    },
  },
}

export const postAnythingAndHandler = defineHandler({})

export const postAnythingOrHandler = defineHandler({})

export const postAnythingAndOrHandler = defineHandler({})

export const postAnythingManyAndOrHandler = defineHandler({})
