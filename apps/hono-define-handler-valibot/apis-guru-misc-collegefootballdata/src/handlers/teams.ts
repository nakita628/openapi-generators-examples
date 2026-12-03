import { Hono } from 'hono'
import { getTeamsHandler, getTeamsFbsHandler, getTeamsMatchupHandler } from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    getTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/fbs',
    getTeamsFbsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/matchup',
    getTeamsMatchupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
