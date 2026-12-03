import { Elysia } from 'elysia'
import {
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsOptionalAppIdSchema,
  DefsWorkspaceIdSchema,
  ObjsUserProfileSchema,
} from '../../components/schemas'
import { UsersProfileSetModel } from './model'

export const usersProfileSet = new Elysia()
  .model({
    DefsBotId: DefsBotIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsOptionalAppId: DefsOptionalAppIdSchema,
    DefsWorkspaceId: DefsWorkspaceIdSchema,
    ObjsUserProfile: ObjsUserProfileSchema,
  })
  .post('/users.profile.set', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsersProfileSetModel.users_profile_setHeaders,
    body: UsersProfileSetModel.users_profile_setBody,
    response: {
      200: UsersProfileSetModel.users_profile_setResponse200,
      default: UsersProfileSetModel.users_profile_setResponsedefault,
    },
    detail: {
      tags: ['users.profile', 'users'],
      description: 'Set the profile information for a user.',
      operationId: 'users_profile_set',
      security: [{ slackAuth: ['users.profile:write'] }],
    },
  })
