import { Elysia } from 'elysia'
import { ApiResponseSchema } from '../../components/schemas'
import { LogoutModel } from './model'

export const logout = new Elysia()
  .model({ ApiResponse: ApiResponseSchema })
  .get('/logout', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['token'],
      summary: 'Invalidate an admin access token',
      description: 'Allows to invalidate an admin token before its expiration',
      operationId: 'logout',
      security: [{ BearerAuth: [] }],
    },
  })
