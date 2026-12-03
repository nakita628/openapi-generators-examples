import { Hono } from 'hono'
import { getTeamsTeamIDMetricsHandler, getTeamsTeamIDMetricsMaxHandler } from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams/:teamID/metrics',
    getTeamsTeamIDMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamID/metrics/max',
    getTeamsTeamIDMetricsMaxHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
