import { Elysia } from 'elysia'
import {
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsOptionalAppIdSchema,
  DefsWorkspaceIdSchema,
  ObjsUserProfileSchema,
} from '../../components/schemas'
import { UsersProfileGetModel } from './model'

export const usersProfileGet = new Elysia()
  .model({
    DefsBotId: DefsBotIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsOptionalAppId: DefsOptionalAppIdSchema,
    DefsWorkspaceId: DefsWorkspaceIdSchema,
    ObjsUserProfile: ObjsUserProfileSchema,
  })
  .get('/users.profile.get', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersProfileGetModel.users_profile_getQuery,
    response: {
      200: UsersProfileGetModel.users_profile_getResponse200,
      default: UsersProfileGetModel.users_profile_getResponsedefault,
    },
    detail: {
      tags: ['users.profile', 'users'],
      description: "Retrieves a user's profile information.",
      operationId: 'users_profile_get',
      security: [{ slackAuth: ['users.profile:read'] }],
    },
  })
