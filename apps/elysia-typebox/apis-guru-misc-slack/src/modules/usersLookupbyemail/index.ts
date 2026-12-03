import { Elysia } from 'elysia'
import {
  DefsBotIdSchema,
  DefsEnterpriseIdSchema,
  DefsEnterpriseNameSchema,
  DefsEnterpriseUserIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsOptionalAppIdSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  DefsWorkspaceIdSchema,
  ObjsEnterpriseUserSchema,
  ObjsTeamProfileFieldSchema,
  ObjsTeamProfileFieldOptionSchema,
  ObjsUserSchema,
  ObjsUserProfileSchema,
} from '../../components/schemas'
import { UsersLookupbyemailModel } from './model'

export const usersLookupbyemail = new Elysia()
  .model({
    DefsBotId: DefsBotIdSchema,
    DefsEnterpriseId: DefsEnterpriseIdSchema,
    DefsEnterpriseName: DefsEnterpriseNameSchema,
    DefsEnterpriseUserId: DefsEnterpriseUserIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsOptionalAppId: DefsOptionalAppIdSchema,
    DefsTeam: DefsTeamSchema,
    DefsUserId: DefsUserIdSchema,
    DefsWorkspaceId: DefsWorkspaceIdSchema,
    ObjsEnterpriseUser: ObjsEnterpriseUserSchema,
    ObjsTeamProfileField: ObjsTeamProfileFieldSchema,
    ObjsTeamProfileFieldOption: ObjsTeamProfileFieldOptionSchema,
    ObjsUser: ObjsUserSchema,
    ObjsUserProfile: ObjsUserProfileSchema,
  })
  .get('/users.lookupByEmail', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersLookupbyemailModel.users_lookupByEmailQuery,
    response: {
      200: UsersLookupbyemailModel.users_lookupByEmailResponse200,
      default: UsersLookupbyemailModel.users_lookupByEmailResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: 'Find a user with an email address.',
      operationId: 'users_lookupByEmail',
      security: [{ slackAuth: ['users:read.email'] }],
    },
  })
