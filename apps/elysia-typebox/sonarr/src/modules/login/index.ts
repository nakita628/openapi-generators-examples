import { Elysia, t } from 'elysia'
import { ProblemDetailsSchema } from '../../components/schemas'
import { LoginModel } from './model'

export const login = new Elysia()
  .model({ ProblemDetails: ProblemDetailsSchema })
  .get('/login/sso', ({ query }) => { throw new Error('Not implemented') }, {
    query: LoginModel.getLoginSsoQuery,
    response: { 302: t.Void() },
    detail: { tags: ['Authentication'], operationId: 'getLoginSso' },
  })
  .get('/login', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['StaticResource'], operationId: 'getLogin' },
  })
  .post('/login', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LoginModel.postLoginQuery,
    body: LoginModel.postLoginBody,
    response: { 302: t.Void(), 401: 'ProblemDetails' },
    detail: { tags: ['Authentication'], operationId: 'postLogin' },
  })
