import { Elysia } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../../components/schemas'
import { TeamAccesslogsModel } from './model'

export const teamAccesslogs = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsUserId: DefsUserIdSchema,
    ObjsPaging: ObjsPagingSchema,
  })
  .get('/team.accessLogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamAccesslogsModel.team_accessLogsQuery,
    response: {
      200: TeamAccesslogsModel.team_accessLogsResponse200,
      default: TeamAccesslogsModel.team_accessLogsResponsedefault,
    },
    detail: {
      tags: ['team'],
      description: 'Gets the access logs for the current team.',
      operationId: 'team_accessLogs',
      security: [{ slackAuth: ['admin'] }],
    },
  })
