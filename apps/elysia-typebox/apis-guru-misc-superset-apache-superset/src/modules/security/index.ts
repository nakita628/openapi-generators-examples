import { Elysia } from 'elysia'
import { SecurityModel } from './model'

export const security = new Elysia()
  .get('/security/csrf_token', () => { throw new Error('Not implemented') }, {
    response: {
      200: SecurityModel.getSecurityCsrf_tokenResponse200,
      401: SecurityModel.getSecurityCsrf_tokenResponse401,
      500: SecurityModel.getSecurityCsrf_tokenResponse500,
    },
    detail: {
      tags: ['Security'],
      description: 'Fetch the CSRF token',
      operationId: 'getSecurityCsrf_token',
      security: [{ jwt: [] }],
    },
  })
  .post('/security/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: SecurityModel.postSecurityLoginBody,
    response: {
      200: SecurityModel.postSecurityLoginResponse200,
      400: SecurityModel.postSecurityLoginResponse400,
      401: SecurityModel.postSecurityLoginResponse401,
      500: SecurityModel.postSecurityLoginResponse500,
    },
    detail: {
      tags: ['Security'],
      description: 'Authenticate and get a JWT access and refresh token',
      operationId: 'postSecurityLogin',
    },
  })
  .post('/security/refresh', () => { throw new Error('Not implemented') }, {
    response: {
      200: SecurityModel.postSecurityRefreshResponse200,
      401: SecurityModel.postSecurityRefreshResponse401,
      500: SecurityModel.postSecurityRefreshResponse500,
    },
    detail: {
      tags: ['Security'],
      description: 'Use the refresh token to get a new JWT access token',
      operationId: 'postSecurityRefresh',
      security: [{ jwt_refresh: [] }],
    },
  })
