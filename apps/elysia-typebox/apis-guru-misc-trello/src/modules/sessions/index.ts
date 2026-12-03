import { Elysia, t } from 'elysia'
import { SessionsSchema, SessionsStatusSchema } from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({ Sessions: SessionsSchema, SessionsStatus: SessionsStatusSchema })
  .post('/sessions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.addSessionsQuery,
    body: 'Sessions',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['session'],
      summary: 'addSessions()',
      operationId: 'addSessions',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/sessions/socket', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.getSessionsSocketQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['session'],
      summary: 'getSessionsSocket()',
      description:
        'This is the route for WebSocket requests.  See the socket API reference for a description of WebSocket usage.',
      operationId: 'getSessionsSocket',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/sessions/:idSession', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.updateSessionsByIdSessionParams,
    query: SessionsModel.updateSessionsByIdSessionQuery,
    body: 'Sessions',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['session'],
      summary: 'updateSessionsByIdSession()',
      operationId: 'updateSessionsByIdSession',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/sessions/:idSession/status', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.updateSessionsStatusByIdSessionParams,
    query: SessionsModel.updateSessionsStatusByIdSessionQuery,
    body: 'SessionsStatus',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['session'],
      summary: 'updateSessionsStatusByIdSession()',
      operationId: 'updateSessionsStatusByIdSession',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
