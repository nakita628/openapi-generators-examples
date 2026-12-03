import { Elysia, t } from 'elysia'
import { UserSchema } from '../../components/schemas'
import { SessionModel } from './model'

export const session = new Elysia()
  .model({ User: UserSchema })
  .get('/session', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionModel.getSessionQuery,
    response: { 200: 'User', 404: t.Void() },
    detail: { tags: ['Session'], summary: 'Fetch Session information', operationId: 'getSession' },
  })
  .post('/session', ({ body }) => { throw new Error('Not implemented') }, {
    body: SessionModel.postSessionBody,
    response: { 200: 'User', 401: t.Void() },
    detail: { tags: ['Session'], summary: 'Create a new Session', operationId: 'postSession' },
  })
  .delete('/session', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Session'], summary: 'Close the Session', operationId: 'deleteSession' },
  })
