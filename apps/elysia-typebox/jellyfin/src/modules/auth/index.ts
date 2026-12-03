import { Elysia, t } from 'elysia'
import {
  AuthenticationInfoSchema,
  AuthenticationInfoQueryResultSchema,
  NameIdPairSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthenticationInfo: AuthenticationInfoSchema,
    AuthenticationInfoQueryResult: AuthenticationInfoQueryResultSchema,
    NameIdPair: NameIdPairSchema,
  })
  .get('/Auth/Keys', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AuthenticationInfoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Get all keys.',
      operationId: 'GetKeys',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Auth/Keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.CreateKeyQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Create a new api key.',
      operationId: 'CreateKey',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/Auth/Keys/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.RevokeKeyParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Remove an api key.',
      operationId: 'RevokeKey',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Auth/PasswordResetProviders', () => { throw new Error('Not implemented') }, {
    response: {
      200: AuthModel.GetPasswordResetProvidersResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Get all password reset providers.',
      operationId: 'GetPasswordResetProviders',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Auth/Providers', () => { throw new Error('Not implemented') }, {
    response: {
      200: AuthModel.GetAuthProvidersResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Get all auth providers.',
      operationId: 'GetAuthProviders',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
