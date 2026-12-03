import { Elysia } from 'elysia'
import { ErrorSchema, UserInfoSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ Error: ErrorSchema, UserInfo: UserInfoSchema })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserInfo', 500: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get current user',
      description: 'Returns information about the currently authenticated user.',
      operationId: 'getCurrentUserInfo',
    },
  })
