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
import { UsergroupsUpdateModel } from './model'

export const usergroupsUpdate = new Elysia()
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
  .post('/usergroups.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsergroupsUpdateModel.usergroups_updateHeaders,
    body: UsergroupsUpdateModel.usergroups_updateBody,
    response: {
      200: UsergroupsUpdateModel.usergroups_updateResponse200,
      default: UsergroupsUpdateModel.usergroups_updateResponsedefault,
    },
    detail: {
      tags: ['usergroups'],
      description: 'Update an existing User Group',
      operationId: 'usergroups_update',
      security: [{ slackAuth: ['usergroups:write'] }],
    },
  })
