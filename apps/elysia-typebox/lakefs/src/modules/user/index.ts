import { Elysia } from 'elysia'
import { CurrentUserSchema, UserSchema } from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({ CurrentUser: CurrentUserSchema, User: UserSchema })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CurrentUser' },
    detail: { tags: ['auth'], summary: 'get current user', operationId: 'getCurrentUser' },
  })
