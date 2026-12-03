import { Hono } from 'hono'
import {
  getTournamentsHandler,
  getTournamentsPastHandler,
  getTournamentsRunningHandler,
  getTournamentsUpcomingHandler,
  getTournamentsTournamentIdOrSlugHandler,
  getTournamentsTournamentIdOrSlugBracketsHandler,
  getTournamentsTournamentIdOrSlugMatchesHandler,
  getTournamentsTournamentIdOrSlugPlayersHandler,
  getTournamentsTournamentIdOrSlugRostersHandler,
  getTournamentsTournamentIdOrSlugStandingsHandler,
  getTournamentsTournamentIdOrSlugTeamsHandler,
} from '../routes'

export const tournamentsHandler = new Hono()
  .get(
    '/tournaments',
    getTournamentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/past',
    getTournamentsPastHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/running',
    getTournamentsRunningHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/upcoming',
    getTournamentsUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/:tournament_id_or_slug',
    getTournamentsTournamentIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/:tournament_id_or_slug/brackets',
    getTournamentsTournamentIdOrSlugBracketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/:tournament_id_or_slug/matches',
    getTournamentsTournamentIdOrSlugMatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/:tournament_id_or_slug/players',
    getTournamentsTournamentIdOrSlugPlayersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/:tournament_id_or_slug/rosters',
    getTournamentsTournamentIdOrSlugRostersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/:tournament_id_or_slug/standings',
    getTournamentsTournamentIdOrSlugStandingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tournaments/:tournament_id_or_slug/teams',
    getTournamentsTournamentIdOrSlugTeamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
