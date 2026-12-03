import { Elysia, t } from 'elysia'
import { SessionModel } from './model'

export const session = new Elysia()
  .get('/session/create/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionModel.get_session_createParams,
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['default'],
      description:
        'Create a session key to keep search context. The session is attached to a name. After the session is created, the header `hashlookup_session` can be set to the session name.',
      operationId: 'get_session_create',
    },
  })
  .get('/session/get/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionModel.get_session_matchesParams,
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['default'],
      description: 'Return set of matching and non-matching hashes from a session.',
      operationId: 'get_session_matches',
    },
  })
