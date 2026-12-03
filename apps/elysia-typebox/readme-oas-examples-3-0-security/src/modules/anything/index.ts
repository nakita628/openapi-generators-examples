import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .get('/anything/apiKey', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API Key'],
      summary: 'Query parameter',
      description: '`apiKey` auth will be supplied within an `apiKey` query parameter.',
      operationId: 'getAnythingApiKey',
      security: [{ apiKey_query: [] }],
    },
  })
  .put('/anything/apiKey', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API Key'],
      summary: 'Header',
      description: '`apiKey` auth will be supplied within an `X-API-KEY` header.',
      operationId: 'putAnythingApiKey',
      security: [{ apiKey_header: [] }],
    },
  })
  .post('/anything/apiKey', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['API Key'],
      summary: 'Cookie',
      description: '`apiKey` auth will be supplied within an `api_key` cookie.',
      operationId: 'postAnythingApiKey',
      security: [{ apiKey_cookie: [] }],
    },
  })
  .post('/anything/basic', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['HTTP'],
      summary: 'Basic',
      description:
        'Authentication credentials will be supplied within a `Basic` `Authorization` header.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
      operationId: 'postAnythingBasic',
      security: [{ basic: [] }],
    },
  })
  .put('/anything/bearer', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['HTTP'],
      summary: 'Bearer (`jwt` format)',
      description:
        "Authentication credentials will be supplied within a `Bearer` `Authorization` header, but its data should be controlled as a JWT.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample\n\n> ℹ️\n> We currently do not support any special handling for this so they're handled as a standard `Bearer` authentication token.",
      operationId: 'putAnythingBearer',
      security: [{ bearer_jwt: [] }],
    },
  })
  .post('/anything/bearer', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['HTTP'],
      summary: 'Bearer',
      description:
        'Authentication credentials will be supplied within a `Bearer` `Authorization` header.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
      operationId: 'postAnythingBearer',
      security: [{ bearer: [] }],
    },
  })
  .get('/anything/oauth2', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['OAuth 2'],
      summary: 'General support (authorizationCode flow type)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      operationId: 'getAnythingOauth2',
      security: [{ oauth2_authorizationCode: ['write:things'] }],
    },
  })
  .put('/anything/oauth2', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['OAuth 2'],
      summary: 'General support (clientCredentials flow type)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      operationId: 'putAnythingOauth2',
      security: [{ oauth2_clientCredentials: ['write:things'] }],
    },
  })
  .post('/anything/oauth2', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['OAuth 2'],
      summary: 'General support (all flow types)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      operationId: 'postAnythingOauth2',
      security: [{ oauth2: ['write:things'] }],
    },
  })
  .delete('/anything/oauth2', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['OAuth 2'],
      summary: 'General support (password flow type)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      operationId: 'deleteAnythingOauth2',
      security: [{ oauth2_password: ['write:things'] }],
    },
  })
  .patch('/anything/oauth2', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['OAuth 2'],
      summary: 'General support (implicit flow type)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      operationId: 'patchAnythingOauth2',
      security: [{ oauth2_implicit: ['write:things'] }],
    },
  })
  .post('/anything/openIdConnect', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['OpenID Connect'],
      summary: 'General support',
      description: '🚧 This is not supported.',
      operationId: 'postAnythingOpenIdConnect',
      security: [{ openIdConnect: [] }],
    },
  })
  .post('/anything/no-auth', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Other'],
      summary: 'No auth requirements',
      description: 'This operation does not have any authentication requirements.',
      operationId: 'postAnythingNoAuth',
    },
  })
  .get('/anything/optional-auth', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Other'],
      summary: 'Optional auth',
      description:
        'The `apiKey` query parameter auth on this operation is optional.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-requirement-object',
      operationId: 'getAnythingOptionalAuth',
      security: [{ apiKey_query: [] }, {}],
    },
  })
