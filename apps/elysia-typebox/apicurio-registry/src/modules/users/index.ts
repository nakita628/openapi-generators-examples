import { Elysia } from 'elysia'
import { AuthErrorSchema, ErrorSchema, UserInfoSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ AuthError: AuthErrorSchema, Error: ErrorSchema, UserInfo: UserInfoSchema })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserInfo', 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get current user',
      description: 'Returns information about the currently authenticated user.',
      operationId: 'getCurrentUserInfo',
    },
  })
