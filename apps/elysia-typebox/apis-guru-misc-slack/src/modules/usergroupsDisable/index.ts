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
import { UsergroupsDisableModel } from './model'

export const usergroupsDisable = new Elysia()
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
  .post('/usergroups.disable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsergroupsDisableModel.usergroups_disableHeaders,
    body: UsergroupsDisableModel.usergroups_disableBody,
    response: {
      200: UsergroupsDisableModel.usergroups_disableResponse200,
      default: UsergroupsDisableModel.usergroups_disableResponsedefault,
    },
    detail: {
      tags: ['usergroups'],
      description: 'Disable an existing User Group',
      operationId: 'usergroups_disable',
      security: [{ slackAuth: ['usergroups:write'] }],
    },
  })
