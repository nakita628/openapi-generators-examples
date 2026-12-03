import { Elysia, t } from 'elysia'
import { AuthModel } from './model'

export const auth = new Elysia()
  .get('/auth/first_time_login', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.first_time_login_auth_first_time_login_getResponse200 },
    detail: {
      tags: ['Auth'],
      summary: 'First Time Login',
      description:
        '**Access:** Public — no authentication required.\n\nReturn whether the admin first-time login help flag is set in config.\n\nThis endpoint is intentionally unauthenticated so the login page can\nquery it before a user is authenticated.',
      operationId: 'first_time_login_auth_first_time_login_get',
    },
  })
  .get('/auth', () => { throw new Error('Not implemented') }, {
    response: { 202: AuthModel.auth_auth_getResponse202, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Authenticate request',
      description:
        '**Access:** Public — no authentication required.\n\nAuthenticates the current request based on proxy headers or JWT token. This endpoint verifies authentication credentials and manages JWT token refresh. On success, no JSON body is returned; authentication state is communicated via response headers and cookies.',
      operationId: 'auth_auth_get',
    },
  })
