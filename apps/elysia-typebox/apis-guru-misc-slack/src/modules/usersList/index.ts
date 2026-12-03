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
  ObjsResponseMetadataSchema,
  ObjsTeamProfileFieldSchema,
  ObjsTeamProfileFieldOptionSchema,
  ObjsUserSchema,
  ObjsUserProfileSchema,
} from '../../components/schemas'
import { UsersListModel } from './model'

export const usersList = new Elysia()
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
    ObjsResponseMetadata: ObjsResponseMetadataSchema,
    ObjsTeamProfileField: ObjsTeamProfileFieldSchema,
    ObjsTeamProfileFieldOption: ObjsTeamProfileFieldOptionSchema,
    ObjsUser: ObjsUserSchema,
    ObjsUserProfile: ObjsUserProfileSchema,
  })
  .get('/users.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersListModel.users_listQuery,
    response: {
      200: UsersListModel.users_listResponse200,
      default: UsersListModel.users_listResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: 'Lists all users in a Slack team.',
      operationId: 'users_list',
      security: [{ slackAuth: ['users:read'] }],
    },
  })
