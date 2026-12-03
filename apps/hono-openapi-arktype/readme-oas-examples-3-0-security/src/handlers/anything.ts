import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const anythingHandler = new Hono()
  .get(
    '/anything/apiKey',
    describeRoute({
      summary: 'Query parameter',
      description: '`apiKey` auth will be supplied within an `apiKey` query parameter.',
      tags: ['API Key'],
      responses: { '200': { description: 'OK' } },
      security: [{ apiKey_query: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/apiKey',
    describeRoute({
      summary: 'Header',
      description: '`apiKey` auth will be supplied within an `X-API-KEY` header.',
      tags: ['API Key'],
      responses: { '200': { description: 'OK' } },
      security: [{ apiKey_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/apiKey',
    describeRoute({
      summary: 'Cookie',
      description: '`apiKey` auth will be supplied within an `api_key` cookie.',
      tags: ['API Key'],
      responses: { '200': { description: 'OK' } },
      security: [{ apiKey_cookie: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/basic',
    describeRoute({
      summary: 'Basic',
      description:
        'Authentication credentials will be supplied within a `Basic` `Authorization` header.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
      tags: ['HTTP'],
      responses: { '200': { description: 'OK' } },
      security: [{ basic: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/bearer',
    describeRoute({
      summary: 'Bearer (`jwt` format)',
      description:
        "Authentication credentials will be supplied within a `Bearer` `Authorization` header, but its data should be controlled as a JWT.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample\n\n> ℹ️\n> We currently do not support any special handling for this so they're handled as a standard `Bearer` authentication token.",
      tags: ['HTTP'],
      responses: { '200': { description: 'OK' } },
      security: [{ bearer_jwt: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/bearer',
    describeRoute({
      summary: 'Bearer',
      description:
        'Authentication credentials will be supplied within a `Bearer` `Authorization` header.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
      tags: ['HTTP'],
      responses: { '200': { description: 'OK' } },
      security: [{ bearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/oauth2',
    describeRoute({
      summary: 'General support (authorizationCode flow type)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      tags: ['OAuth 2'],
      responses: { '200': { description: 'OK' } },
      security: [{ oauth2_authorizationCode: ['write:things'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/oauth2',
    describeRoute({
      summary: 'General support (clientCredentials flow type)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      tags: ['OAuth 2'],
      responses: { '200': { description: 'OK' } },
      security: [{ oauth2_clientCredentials: ['write:things'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/oauth2',
    describeRoute({
      summary: 'General support (all flow types)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      tags: ['OAuth 2'],
      responses: { '200': { description: 'OK' } },
      security: [{ oauth2: ['write:things'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anything/oauth2',
    describeRoute({
      summary: 'General support (password flow type)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      tags: ['OAuth 2'],
      responses: { '200': { description: 'OK' } },
      security: [{ oauth2_password: ['write:things'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/oauth2',
    describeRoute({
      summary: 'General support (implicit flow type)',
      description:
        '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
      tags: ['OAuth 2'],
      responses: { '200': { description: 'OK' } },
      security: [{ oauth2_implicit: ['write:things'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/openIdConnect',
    describeRoute({
      summary: 'General support',
      description: '🚧 This is not supported.',
      tags: ['OpenID Connect'],
      responses: { '200': { description: 'OK' } },
      security: [{ openIdConnect: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/no-auth',
    describeRoute({
      summary: 'No auth requirements',
      description: 'This operation does not have any authentication requirements.',
      tags: ['Other'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/optional-auth',
    describeRoute({
      summary: 'Optional auth',
      description:
        'The `apiKey` query parameter auth on this operation is optional.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-requirement-object',
      tags: ['Other'],
      responses: { '200': { description: 'OK' } },
      security: [{ apiKey_query: [] }, {}],
    }),
    (c) => { throw new Error('Not implemented') },
  )
