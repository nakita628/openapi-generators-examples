import { Elysia } from 'elysia'
import {
  DefsChannelIdSchema,
  DefsGroupIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsSubteamIdSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  ObjsSubteamSchema,
} from '../../components/schemas'
import { UsergroupsUsersUpdateModel } from './model'

export const usergroupsUsersUpdate = new Elysia()
  .model({
    DefsChannelId: DefsChannelIdSchema,
    DefsGroupId: DefsGroupIdSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsSubteamId: DefsSubteamIdSchema,
    DefsTeam: DefsTeamSchema,
    DefsUserId: DefsUserIdSchema,
    ObjsSubteam: ObjsSubteamSchema,
  })
  .post('/usergroups.users.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsergroupsUsersUpdateModel.usergroups_users_updateHeaders,
    body: UsergroupsUsersUpdateModel.usergroups_users_updateBody,
    response: {
      200: UsergroupsUsersUpdateModel.usergroups_users_updateResponse200,
      default: UsergroupsUsersUpdateModel.usergroups_users_updateResponsedefault,
    },
    detail: {
      tags: ['usergroups.users', 'usergroups'],
      description: 'Update the list of users for a User Group',
      operationId: 'usergroups_users_update',
      security: [{ slackAuth: ['usergroups:write'] }],
    },
  })
