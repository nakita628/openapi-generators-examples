import { Elysia, t } from 'elysia'
import { LoginModel } from './model'

export const login = new Elysia().post('/login', ({ query }) => { throw new Error('Not implemented') }, {
  query: LoginModel.authLoginQuery,
  response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
  detail: {
    tags: ['Authentication'],
    summary: 'Login',
    description:
      'User login by email and password. Used only on Sinao API. CloudAccounting API needs a different API key',
    operationId: 'auth.login',
  },
})
