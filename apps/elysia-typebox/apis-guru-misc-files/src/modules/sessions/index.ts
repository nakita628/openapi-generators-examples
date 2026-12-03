import { Elysia, t } from 'elysia'
import { SessionEntitySchema } from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({ SessionEntity: SessionEntitySchema })
  .post('/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: SessionsModel.PostSessionsBody,
    response: {
      201: 'SessionEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sessions'],
      summary: 'Create user session (log in)',
      description: 'Create user session (log in)',
      operationId: 'PostSessions',
    },
  })
  .delete('/sessions', () => { throw new Error('Not implemented') }, {
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sessions'],
      summary: 'Delete user session (log out)',
      description: 'Delete user session (log out)',
      operationId: 'DeleteSessions',
    },
  })
