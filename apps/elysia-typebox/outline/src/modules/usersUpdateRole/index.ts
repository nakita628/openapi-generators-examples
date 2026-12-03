import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { UsersUpdateRoleModel } from './model'

export const usersUpdateRole = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/users.update_role', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersUpdateRoleModel.usersUpdateRoleBody,
    response: {
      200: UsersUpdateRoleModel.usersUpdateRoleResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: UsersUpdateRoleModel.usersUpdateRoleResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Change a users role',
      description: 'Change the role of a user, only available to admin authorization.',
      operationId: 'usersUpdateRole',
    },
  })
