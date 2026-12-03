import { Elysia } from 'elysia'
import { ErrorSchema, UserSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ Error: ErrorSchema, User: UserSchema })
  .get('/users', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User', 401: 'Error', 406: 'Error', 429: 'Error', 500: 'Error', 503: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get the authenticated user',
      description: 'Retrieve the user associated with the provided API key.\n',
      operationId: 'get-user',
    },
  })
