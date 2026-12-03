import { Elysia } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
} from '../../components/schemas'
import { UsersIdentityModel } from './model'

export const usersIdentity = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsTeam: DefsTeamSchema,
    DefsUserId: DefsUserIdSchema,
  })
  .get('/users.identity', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersIdentityModel.users_identityQuery,
    response: {
      200: UsersIdentityModel.users_identityResponse200,
      default: UsersIdentityModel.users_identityResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: "Get a user's identity.",
      operationId: 'users_identity',
      security: [{ slackAuth: ['identity.basic'] }],
    },
  })
