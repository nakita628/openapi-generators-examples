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
import { UsergroupsCreateModel } from './model'

export const usergroupsCreate = new Elysia()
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
  .post('/usergroups.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsergroupsCreateModel.usergroups_createHeaders,
    body: UsergroupsCreateModel.usergroups_createBody,
    response: {
      200: UsergroupsCreateModel.usergroups_createResponse200,
      default: UsergroupsCreateModel.usergroups_createResponsedefault,
    },
    detail: {
      tags: ['usergroups'],
      description: 'Create a User Group',
      operationId: 'usergroups_create',
      security: [{ slackAuth: ['usergroups:write'] }],
    },
  })
