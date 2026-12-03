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
import { UsergroupsEnableModel } from './model'

export const usergroupsEnable = new Elysia()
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
  .post('/usergroups.enable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsergroupsEnableModel.usergroups_enableHeaders,
    body: UsergroupsEnableModel.usergroups_enableBody,
    response: {
      200: UsergroupsEnableModel.usergroups_enableResponse200,
      default: UsergroupsEnableModel.usergroups_enableResponsedefault,
    },
    detail: {
      tags: ['usergroups'],
      description: 'Enable a User Group',
      operationId: 'usergroups_enable',
      security: [{ slackAuth: ['usergroups:write'] }],
    },
  })
