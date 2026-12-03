import { Hono } from 'hono'
import {
  getLeaguesHandler,
  getLeaguesLeagueIdOrSlugHandler,
  getLeaguesLeagueIdOrSlugMatchesHandler,
  getLeaguesLeagueIdOrSlugMatchesPastHandler,
  getLeaguesLeagueIdOrSlugMatchesRunningHandler,
  getLeaguesLeagueIdOrSlugMatchesUpcomingHandler,
  getLeaguesLeagueIdOrSlugSeriesHandler,
  getLeaguesLeagueIdOrSlugTournamentsHandler,
} from '../routes'

export const leaguesHandler = new Hono()
  .get(
    '/leagues',
    getLeaguesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id_or_slug',
    getLeaguesLeagueIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id_or_slug/matches',
    getLeaguesLeagueIdOrSlugMatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id_or_slug/matches/past',
    getLeaguesLeagueIdOrSlugMatchesPastHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id_or_slug/matches/running',
    getLeaguesLeagueIdOrSlugMatchesRunningHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id_or_slug/matches/upcoming',
    getLeaguesLeagueIdOrSlugMatchesUpcomingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id_or_slug/series',
    getLeaguesLeagueIdOrSlugSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/leagues/:league_id_or_slug/tournaments',
    getLeaguesLeagueIdOrSlugTournamentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
