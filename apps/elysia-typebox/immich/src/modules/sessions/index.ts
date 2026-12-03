import { Elysia, t } from 'elysia'
import {
  SessionCreateDtoSchema,
  SessionCreateResponseDtoSchema,
  SessionResponseDtoSchema,
  SessionUpdateDtoSchema,
} from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    SessionCreateDto: SessionCreateDtoSchema,
    SessionCreateResponseDto: SessionCreateResponseDtoSchema,
    SessionResponseDto: SessionResponseDtoSchema,
    SessionUpdateDto: SessionUpdateDtoSchema,
  })
  .get('/sessions', () => { throw new Error('Not implemented') }, {
    response: { 200: SessionsModel.getSessionsResponse200 },
    detail: {
      tags: ['Sessions'],
      summary: 'Retrieve sessions',
      description: 'Retrieve a list of sessions for the user.',
      operationId: 'getSessions',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SessionCreateDto',
    response: { 201: 'SessionCreateResponseDto' },
    detail: {
      tags: ['Sessions'],
      summary: 'Create a session',
      description:
        'Create a session as a child to the current session. This endpoint is used for casting.',
      operationId: 'createSession',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/sessions', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Delete all sessions',
      description: 'Delete all sessions for the user. This will not delete the current session.',
      operationId: 'deleteAllSessions',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/sessions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.updateSessionParams,
    body: 'SessionUpdateDto',
    response: { 200: 'SessionResponseDto' },
    detail: {
      tags: ['Sessions'],
      summary: 'Update a session',
      description: 'Update a specific session identified by id.',
      operationId: 'updateSession',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/sessions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.deleteSessionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Delete a session',
      description: 'Delete a specific session by id.',
      operationId: 'deleteSession',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/sessions/:id/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.lockSessionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Lock a session',
      description: 'Lock a specific session by id.',
      operationId: 'lockSession',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
