import { Elysia } from 'elysia'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../../components/schemas'
import { TeamIntegrationlogsModel } from './model'

export const teamIntegrationlogs = new Elysia()
  .model({
    DefsAppId: DefsAppIdSchema,
    DefsChannel: DefsChannelSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsUserId: DefsUserIdSchema,
    ObjsPaging: ObjsPagingSchema,
  })
  .get('/team.integrationLogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamIntegrationlogsModel.team_integrationLogsQuery,
    response: {
      200: TeamIntegrationlogsModel.team_integrationLogsResponse200,
      default: TeamIntegrationlogsModel.team_integrationLogsResponsedefault,
    },
    detail: {
      tags: ['team'],
      description: 'Gets the integration logs for the current team.',
      operationId: 'team_integrationLogs',
      security: [{ slackAuth: ['admin'] }],
    },
  })
