import { Elysia, t } from 'elysia'
import { ProblemDetailsSchema, QuickConnectResultSchema } from '../../components/schemas'
import { QuickconnectModel } from './model'

export const quickconnect = new Elysia()
  .model({ ProblemDetails: ProblemDetailsSchema, QuickConnectResult: QuickConnectResultSchema })
  .post('/QuickConnect/Authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuickconnectModel.AuthorizeQuickConnectQuery,
    response: {
      200: QuickconnectModel.AuthorizeQuickConnectResponse200,
      401: t.Void(),
      403: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Authorizes a pending quick connect request.',
      operationId: 'AuthorizeQuickConnect',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/QuickConnect/Connect', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuickconnectModel.GetQuickConnectStateQuery,
    response: { 200: 'QuickConnectResult', 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Attempts to retrieve authentication information.',
      operationId: 'GetQuickConnectState',
    },
  })
  .get('/QuickConnect/Enabled', () => { throw new Error('Not implemented') }, {
    response: { 200: QuickconnectModel.GetQuickConnectEnabledResponse200, 503: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Gets the current quick connect state.',
      operationId: 'GetQuickConnectEnabled',
    },
  })
  .post('/QuickConnect/Initiate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QuickConnectResult', 401: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Initiate a new quick connect request.',
      operationId: 'InitiateQuickConnect',
    },
  })
