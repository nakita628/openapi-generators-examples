import { Hono } from 'hono'
import {
  getLeaguesHandler,
  getLeaguesLeagueIdHandler,
  getLeaguesLeagueIdMatchesHandler,
  getLeaguesLeagueIdMatchIdsHandler,
  getLeaguesLeagueIdTeamsHandler,
} from '../routes'

export const leaguesHandler = new Hono()
  .get(
    '/leagues',
    getLeaguesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id',
    getLeaguesLeagueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id/matches',
    getLeaguesLeagueIdMatchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id/matchIds',
    getLeaguesLeagueIdMatchIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id/teams',
    getLeaguesLeagueIdTeamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
