import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { UsersActivateModel } from './model'

export const usersActivate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/users.activate', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersActivateModel.usersActivateBody,
    response: {
      200: UsersActivateModel.usersActivateResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: UsersActivateModel.usersActivateResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Activate a user',
      description:
        'Activating a previously suspended user allows them to signin again. Users that are activated will cause billing totals to be re-calculated in the hosted version.',
      operationId: 'usersActivate',
    },
  })
