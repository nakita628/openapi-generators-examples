import { Elysia, t } from 'elysia'
import {
  ProblemDetailsSchema,
  QuickConnectResultSchema,
  QuickConnectStateSchema,
} from '../../components/schemas'
import { QuickconnectModel } from './model'

export const quickconnect = new Elysia()
  .model({
    ProblemDetails: ProblemDetailsSchema,
    QuickConnectResult: QuickConnectResultSchema,
    QuickConnectState: QuickConnectStateSchema,
  })
  .post('/QuickConnect/Activate', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['QuickConnect'],
      summary: 'Temporarily activates quick connect for five minutes.',
      operationId: 'Activate',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/QuickConnect/Authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuickconnectModel.AuthorizeQuery,
    response: { 200: QuickconnectModel.AuthorizeResponse200, 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['QuickConnect'],
      summary: 'Authorizes a pending quick connect request.',
      operationId: 'Authorize',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/QuickConnect/Available', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuickconnectModel.AvailableQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['QuickConnect'],
      summary: 'Enables or disables quick connect.',
      operationId: 'Available',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/QuickConnect/Connect', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuickconnectModel.ConnectQuery,
    response: { 200: 'QuickConnectResult', 404: 'ProblemDetails' },
    detail: {
      tags: ['QuickConnect'],
      summary: 'Attempts to retrieve authentication information.',
      operationId: 'Connect',
    },
  })
  .post('/QuickConnect/Deauthorize', () => { throw new Error('Not implemented') }, {
    response: { 200: QuickconnectModel.DeauthorizeResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['QuickConnect'],
      summary: 'Deauthorize all quick connect devices for the current user.',
      operationId: 'Deauthorize',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/QuickConnect/Initiate', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QuickConnectResult', 401: t.Void() },
    detail: {
      tags: ['QuickConnect'],
      summary: 'Initiate a new quick connect request.',
      operationId: 'Initiate',
    },
  })
  .get('/QuickConnect/Status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QuickConnectState' },
    detail: {
      tags: ['QuickConnect'],
      summary: 'Gets the current quick connect state.',
      operationId: 'GetStatus',
    },
  })
