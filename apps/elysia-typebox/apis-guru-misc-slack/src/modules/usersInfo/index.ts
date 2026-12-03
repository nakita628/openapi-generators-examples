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
import { UsersInfoModel } from './model'

export const usersInfo = new Elysia()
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
  .get('/users.info', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersInfoModel.users_infoQuery,
    response: {
      200: UsersInfoModel.users_infoResponse200,
      default: UsersInfoModel.users_infoResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: 'Gets information about a user.',
      operationId: 'users_info',
      security: [{ slackAuth: ['users:read'] }],
    },
  })
