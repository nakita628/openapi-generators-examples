import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { TeamBillableinfoModel } from './model'

export const teamBillableinfo = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/team.billableInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamBillableinfoModel.team_billableInfoQuery,
    response: {
      200: TeamBillableinfoModel.team_billableInfoResponse200,
      default: TeamBillableinfoModel.team_billableInfoResponsedefault,
    },
    detail: {
      tags: ['team'],
      description: 'Gets billable users information for the current team.',
      operationId: 'team_billableInfo',
      security: [{ slackAuth: ['admin'] }],
    },
  })
