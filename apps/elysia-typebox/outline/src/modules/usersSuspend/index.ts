import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { UsersSuspendModel } from './model'

export const usersSuspend = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/users.suspend', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersSuspendModel.usersSuspendBody,
    response: {
      200: UsersSuspendModel.usersSuspendResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: UsersSuspendModel.usersSuspendResponse429,
    },
    detail: {
      tags: ['Users'],
      summary: 'Suspend a user',
      description:
        'Suspending a user prevents the user from signing in. Users that are suspended are also not counted against billing totals in the hosted version.',
      operationId: 'usersSuspend',
    },
  })
