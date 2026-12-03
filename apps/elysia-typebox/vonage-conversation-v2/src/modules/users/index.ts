import { Elysia } from 'elysia'
import {
  UserIdSchema,
  UserLinksSchema,
  UserListSchema,
  UserNameSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    UserId: UserIdSchema,
    UserLinks: UserLinksSchema,
    UserList: UserListSchema,
    UserName: UserNameSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: UsersModel.getUsersResponse200 },
    detail: { tags: [], summary: 'List Users', operationId: 'get-users' },
  })
