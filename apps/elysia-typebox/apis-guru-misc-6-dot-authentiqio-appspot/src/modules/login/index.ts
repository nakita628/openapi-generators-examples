import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { LoginModel } from './model'

export const login = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: LoginModel.push_login_requestQuery,
    response: { 200: LoginModel.push_login_requestResponse200, 401: 'Error', default: t.Void() },
    detail: {
      tags: ['login', 'post'],
      description:
        'push sign-in request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'push_login_request',
    },
  })
