import { Hono } from 'hono'
import { getTeamsHandler, getTeamsTeamIdHandler, getTeamsTeamIdMetricsHandler } from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    getTeamsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id',
    getTeamsTeamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id/metrics',
    getTeamsTeamIdMetricsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
