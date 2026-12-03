import { Elysia } from 'elysia'
import {
  DefsEnterpriseIdSchema,
  DefsEnterpriseNameSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsWorkspaceIdSchema,
  ObjsExternalOrgMigrationsSchema,
  ObjsIconSchema,
  ObjsPrimaryOwnerSchema,
  ObjsTeamSchema,
} from '../../components/schemas'
import { TeamInfoModel } from './model'

export const teamInfo = new Elysia()
  .model({
    DefsEnterpriseId: DefsEnterpriseIdSchema,
    DefsEnterpriseName: DefsEnterpriseNameSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsWorkspaceId: DefsWorkspaceIdSchema,
    ObjsExternalOrgMigrations: ObjsExternalOrgMigrationsSchema,
    ObjsIcon: ObjsIconSchema,
    ObjsPrimaryOwner: ObjsPrimaryOwnerSchema,
    ObjsTeam: ObjsTeamSchema,
  })
  .get('/team.info', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamInfoModel.team_infoQuery,
    response: {
      200: TeamInfoModel.team_infoResponse200,
      default: TeamInfoModel.team_infoResponsedefault,
    },
    detail: {
      tags: ['team'],
      description: 'Gets information about the current team.',
      operationId: 'team_info',
      security: [{ slackAuth: ['team:read'] }],
    },
  })
