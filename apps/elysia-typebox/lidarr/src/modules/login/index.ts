import { Elysia, t } from 'elysia'
import { LoginModel } from './model'

export const login = new Elysia()
  .get('/login', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['StaticResource'], operationId: 'getLogin' },
  })
  .post('/login', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LoginModel.postLoginQuery,
    body: LoginModel.postLoginBody,
    response: { 200: t.Void() },
    detail: { tags: ['Authentication'], operationId: 'postLogin' },
  })
