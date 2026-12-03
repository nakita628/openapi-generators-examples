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
import { UsergroupsListModel } from './model'

export const usergroupsList = new Elysia()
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
  .get('/usergroups.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsergroupsListModel.usergroups_listQuery,
    response: {
      200: UsergroupsListModel.usergroups_listResponse200,
      default: UsergroupsListModel.usergroups_listResponsedefault,
    },
    detail: {
      tags: ['usergroups'],
      description: 'List all User Groups for a team',
      operationId: 'usergroups_list',
      security: [{ slackAuth: ['usergroups:read'] }],
    },
  })
