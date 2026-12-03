import { Elysia, t } from 'elysia'
import { CredentialsSchema } from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({ Credentials: CredentialsSchema })
  .post('/auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Credentials',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['auth-controller'],
      summary: 'Log In',
      description:
        'Authenticate using username and password, returns token, which must be added to X-Auth-Token in header of all future requests',
      operationId: 'logIn',
    },
  })
  .delete('/auth/logout/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.logOutParams,
    response: { 200: t.Void(), 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['auth-controller'],
      summary: 'Log Out',
      description: 'Log Out',
      operationId: 'logOut',
    },
  })
  .get('/auth/:token/basicuserinformation', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.getBasicUserInformationParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['auth-controller'],
      summary: 'Get Basic User Information',
      description:
        'Once logged in and have a token, get basic user information including group role membership',
      operationId: 'getBasicUserInformation',
    },
  })
