import { Elysia } from 'elysia'
import { ErrorSchema, MaxTeamMetricSchema, TeamMetricSchema } from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({ Error: ErrorSchema, MaxTeamMetric: MaxTeamMetricSchema, TeamMetric: TeamMetricSchema })
  .get('/teams/:teamID/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIDMetricsParams,
    query: TeamsModel.getTeamsByTeamIDMetricsQuery,
    response: {
      200: TeamsModel.getTeamsByTeamIDMetricsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'Team metrics',
      description: 'Get metrics for the team',
      operationId: 'getTeamsByTeamIDMetrics',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/teams/:teamID/metrics/max', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIDMetricsMaxParams,
    query: TeamsModel.getTeamsByTeamIDMetricsMaxQuery,
    response: {
      200: 'MaxTeamMetric',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'Maximum team metrics',
      description: 'Get the maximum metrics for the team in the given interval',
      operationId: 'getTeamsByTeamIDMetricsMax',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
