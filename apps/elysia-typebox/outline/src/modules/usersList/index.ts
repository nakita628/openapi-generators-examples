import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  UserSchema,
  UserFilterSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { UsersListModel } from './model'

export const usersList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserFilter: UserFilterSchema,
    UserRole: UserRoleSchema,
  })
  .post('/users.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersListModel.usersListBody,
    response: {
      200: UsersListModel.usersListResponse200,
      401: 'Error',
      403: 'Error',
      429: UsersListModel.usersListResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'List all users',
      description: 'List and filter all the users in the workspace',
      operationId: 'usersList',
    },
  })
