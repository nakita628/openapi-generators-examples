import { Elysia } from 'elysia'
import { ErrorSchema, UserSchema } from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({ Error: ErrorSchema, User: UserSchema })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User', default: 'Error' },
    detail: { tags: ['user'], summary: 'Get the current user', operationId: 'getCurrentUser' },
  })
