import { Elysia } from 'elysia'
import {
  AdminPriorityLevelSchema,
  ErrorSchema,
  TeamSchema,
  TeamListSchema,
  TeamMetricSchema,
  TeamMetricListSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    AdminPriorityLevel: AdminPriorityLevelSchema,
    Error: ErrorSchema,
    Team: TeamSchema,
    TeamList: TeamListSchema,
    TeamMetric: TeamMetricSchema,
    TeamMetricList: TeamMetricListSchema,
  })
  .get('/teams', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TeamsModel.listTeamsHeaders,
    response: { 200: 'TeamList', 401: 'Error' },
    detail: {
      tags: ['Teams'],
      summary: 'List all teams',
      description: 'This will return a list of team objects for the App.',
      operationId: 'listTeams',
    },
  })
  .get('/teams/:team_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.retrieveTeamParams,
    headers: TeamsModel.retrieveTeamHeaders,
    response: { 200: 'Team', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Teams'],
      summary: 'Retrieve a team',
      description:
        'You can fetch the details of a single team, containing an array of admins that belong to this team.',
      operationId: 'retrieveTeam',
    },
  })
  .get('/teams/:team_id/metrics', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamMetricsParams,
    query: TeamsModel.getTeamMetricsQuery,
    headers: TeamsModel.getTeamMetricsHeaders,
    response: { 200: 'TeamMetricList', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Teams'],
      summary: 'Retrieve team metrics',
      description:
        'Returns real-time activity metrics for admins in the specified team. For each admin, the response includes counts of open, idle, and snoozed conversations.\n\nThis endpoint requires the `realtime_monitoring` feature to be enabled for your workspace.\n',
      operationId: 'getTeamMetrics',
    },
  })
