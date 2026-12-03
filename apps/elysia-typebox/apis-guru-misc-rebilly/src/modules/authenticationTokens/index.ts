import { Elysia, t } from 'elysia'
import {
  AclSchema,
  AclPermissionsSchema,
  ApiKeyScopeSchema,
  AuthenticationTokenSchema,
  BlankProblemSchema,
  CustomerJWTSchema,
  CustomerLinkSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  ServerTimestampSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { AuthenticationTokensModel } from './model'

export const authenticationTokens = new Elysia()
  .model({
    Acl: AclSchema,
    AclPermissions: AclPermissionsSchema,
    ApiKeyScope: ApiKeyScopeSchema,
    AuthenticationToken: AuthenticationTokenSchema,
    BlankProblem: BlankProblemSchema,
    CustomerJWT: CustomerJWTSchema,
    CustomerLink: CustomerLinkSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    ServerTimestamp: ServerTimestampSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/authentication-tokens', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AuthenticationTokensModel.GetAuthenticationTokenCollectionQuery,
    headers: AuthenticationTokensModel.GetAuthenticationTokenCollectionHeaders,
    response: {
      200: AuthenticationTokensModel.GetAuthenticationTokenCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Retrieve a list of auth tokens',
      description: 'Retrieve a list of auth tokens.\n',
      operationId: 'GetAuthenticationTokenCollection',
    },
  })
  .post('/authentication-tokens', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthenticationTokensModel.PostAuthenticationTokenHeaders,
    body: 'AuthenticationToken',
    response: { 201: 'AuthenticationToken', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Login',
      description: 'Login a customer.\n',
      operationId: 'PostAuthenticationToken',
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
    },
  })
  .get('/authentication-tokens/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthenticationTokensModel.GetAuthenticationTokenVerificationParams,
    headers: AuthenticationTokensModel.GetAuthenticationTokenVerificationHeaders,
    response: { 200: 'AuthenticationToken', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Verify',
      description: 'Verify an authentication token.\n',
      operationId: 'GetAuthenticationTokenVerification',
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
    },
  })
  .delete('/authentication-tokens/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuthenticationTokensModel.DeleteAuthenticationTokenParams,
    headers: AuthenticationTokensModel.DeleteAuthenticationTokenHeaders,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Logout a customer',
      description: 'Logout a customer.\n',
      operationId: 'DeleteAuthenticationToken',
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
    },
  })
  .post('/authentication-tokens/:token/exchange', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationTokensModel.PostAuthenticationTokenExchangeParams,
    headers: AuthenticationTokensModel.PostAuthenticationTokenExchangeHeaders,
    body: 'CustomerJWT',
    response: { 201: 'CustomerJWT', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Exchange',
      description:
        'Exchange Authentication Token for JWT.\n\nIt will also invalidate an Authentication Token by default (so it can only be exchanged once).\n',
      operationId: 'PostAuthenticationTokenExchange',
      security: [{ SecretApiKey: [] }, { JWT: [] }, { PublishableApiKey: [] }],
    },
  })
