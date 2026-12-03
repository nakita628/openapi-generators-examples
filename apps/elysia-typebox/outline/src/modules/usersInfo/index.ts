import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { UsersInfoModel } from './model'

export const usersInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/users.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersInfoModel.usersInfoBody,
    response: {
      200: UsersInfoModel.usersInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: UsersInfoModel.usersInfoResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve a user',
      description:
        'Retrieve the details of a user by their unique identifier, including their name, email, avatar, and role within the workspace.',
      operationId: 'usersInfo',
    },
  })
