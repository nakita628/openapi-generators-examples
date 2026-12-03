import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { UsersUpdateModel } from './model'

export const usersUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/users.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersUpdateModel.usersUpdateBody,
    response: {
      200: UsersUpdateModel.usersUpdateResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: UsersUpdateModel.usersUpdateResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'Update a users name or avatar. If no `id` is passed then the user associated with the authentication will be updated by default.',
      operationId: 'usersUpdate',
    },
  })
