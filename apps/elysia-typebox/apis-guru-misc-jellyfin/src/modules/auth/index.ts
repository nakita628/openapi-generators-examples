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
    response: { 200: 'AuthenticationInfoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ApiKey'],
      summary: 'Get all keys.',
      operationId: 'GetKeys',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Auth/Keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.CreateKeyQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ApiKey'],
      summary: 'Create a new api key.',
      operationId: 'CreateKey',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Auth/Keys/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.RevokeKeyParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ApiKey'],
      summary: 'Remove an api key.',
      operationId: 'RevokeKey',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Auth/PasswordResetProviders', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.GetPasswordResetProvidersResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Get all password reset providers.',
      operationId: 'GetPasswordResetProviders',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Auth/Providers', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.GetAuthProvidersResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Get all auth providers.',
      operationId: 'GetAuthProviders',
      security: [{ CustomAuthentication: [] }],
    },
  })
