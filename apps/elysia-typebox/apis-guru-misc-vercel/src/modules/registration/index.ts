import { Elysia, t } from 'elysia'
import { RegistrationModel } from './model'

export const registration = new Elysia()
  .post('/registration', ({ body }) => { throw new Error('Not implemented') }, {
    body: RegistrationModel.emailLoginBody,
    response: { 200: RegistrationModel.emailLoginResponse200, 400: t.Void() },
    detail: {
      tags: ['authentication'],
      summary: 'Login with email',
      description:
        'Request a new login for a user to get a token. This will respond with a verification token and send an email to confirm the request. Once confirmed you can use the verification token to get an authentication token.',
      operationId: 'emailLogin',
    },
  })
  .get('/registration/verify', ({ query }) => { throw new Error('Not implemented') }, {
    query: RegistrationModel.verifyTokenQuery,
    response: {
      200: RegistrationModel.verifyTokenResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['authentication'],
      summary: 'Verify a login request to get an authentication token',
      description:
        'Verify the user accepted the login request and get a authentication token. The user email address and the token received after requesting the login must be added to the URL as a query string with the names `email` and `token`.',
      operationId: 'verifyToken',
    },
  })
