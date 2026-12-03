import { Elysia } from 'elysia'
import { UserSchema } from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({ User: UserSchema })
  .get('/auth/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['auth', 'users'],
      summary: 'Get logged-in user',
      description: 'Returns the currently logged-in user.',
      operationId: 'getAuthMe',
    },
  })
  .post('/auth/plex', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthPlexBody,
    response: { 200: 'User' },
    detail: {
      tags: ['auth'],
      summary: 'Sign in using a Plex token',
      description:
        'Takes an `authToken` (Plex token) to log the user in. Generates a session cookie for use in further requests. If the user does not exist, and there are no other users, then a user will be created with full admin privileges. If a user logs in with access to the main Plex server, they will also have an account created, but without any permissions.',
      operationId: 'postAuthPlex',
    },
  })
  .post('/auth/local', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthLocalBody,
    response: { 200: 'User' },
    detail: {
      tags: ['auth'],
      summary: 'Sign in using a local account',
      description:
        'Takes an `email` and a `password` to log the user in. Generates a session cookie for use in further requests.',
      operationId: 'postAuthLocal',
    },
  })
  .post('/auth/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.postAuthLogoutResponse200 },
    detail: {
      tags: ['auth'],
      summary: 'Sign out and clear session cookie',
      description:
        'Completely clear the session cookie and associated values, effectively signing the user out.',
      operationId: 'postAuthLogout',
    },
  })
  .post('/auth/reset-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.postAuthResetPasswordBody,
    response: { 200: AuthModel.postAuthResetPasswordResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Send a reset password email',
      description: 'Sends a reset password email to the email if the user exists',
      operationId: 'postAuthResetPassword',
    },
  })
  .post('/auth/reset-password/:guid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.postAuthResetPasswordByGuidParams,
    body: AuthModel.postAuthResetPasswordByGuidBody,
    response: { 200: AuthModel.postAuthResetPasswordByGuidResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Reset the password for a user',
      description: 'Resets the password for a user if the given guid is connected to a user',
      operationId: 'postAuthResetPasswordByGuid',
    },
  })
