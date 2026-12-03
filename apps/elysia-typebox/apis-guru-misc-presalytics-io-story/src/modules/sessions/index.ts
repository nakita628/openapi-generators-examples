import { Elysia, t } from 'elysia'
import {
  BaseModelSchema,
  CreateSessionRequestSchema,
  PermissionTypeSchema,
  ProblemDetailSchema,
  SessionSchema,
  StoryCollaboratorSchema,
  ViewSchema,
} from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    BaseModel: BaseModelSchema,
    CreateSessionRequest: CreateSessionRequestSchema,
    PermissionType: PermissionTypeSchema,
    ProblemDetail: ProblemDetailSchema,
    Session: SessionSchema,
    StoryCollaborator: StoryCollaboratorSchema,
    View: ViewSchema,
  })
  .get('/sessions/:session_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.session_id_getParams,
    query: SessionsModel.session_id_getQuery,
    response: { 200: 'Session', 401: 'ProblemDetail', 403: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Sessions'],
      summary: 'Sessions: Get',
      description: 'Get session metadata',
      operationId: 'session_id_get',
    },
  })
  .delete('/sessions/:session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.session_id_deleteParams,
    response: { 204: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Sessions'],
      summary: 'Sessions: Delete by Id',
      description: 'Remove a session and dependant data.',
      operationId: 'session_id_delete',
    },
  })
  .get('/sessions/:session_id/views', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.sessions_id_views_getParams,
    response: {
      200: SessionsModel.sessions_id_views_getResponse200,
      401: 'ProblemDetail',
      403: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Views'],
      summary: 'Views: List Session Views',
      description: 'Get data for all views in a session',
      operationId: 'sessions_id_views_get',
    },
  })
  .post('/sessions/:session_id/views', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.sessions_id_views_postParams,
    body: SessionsModel.sessions_id_views_postBody,
    response: { 200: 'View', 401: 'ProblemDetail', 403: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Views'],
      summary: 'Views: Create A Session View',
      description: 'Create a page view object for a viewing session',
      operationId: 'sessions_id_views_post',
    },
  })
  .get('/:id/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.story_id_sessions_getParams,
    query: SessionsModel.story_id_sessions_getQuery,
    response: {
      200: SessionsModel.story_id_sessions_getResponse200,
      401: 'ProblemDetail',
      403: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Sessions'],
      summary: 'Sessions: List Story Sessions',
      description: 'Get a list of sessions asscoaited with this story',
      operationId: 'story_id_sessions_get',
    },
  })
  .post('/:id/sessions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.story_id_session_postParams,
    body: 'CreateSessionRequest',
    response: { 200: 'Session', 401: 'ProblemDetail', 403: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Sessions'],
      summary: 'Sessions: Create a Session',
      description: 'Create a new session',
      operationId: 'story_id_session_post',
    },
  })
