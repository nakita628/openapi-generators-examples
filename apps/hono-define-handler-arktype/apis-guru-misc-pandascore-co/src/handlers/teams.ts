import { Hono } from 'hono'
import {
  getTeamsHandler,
  getTeamsTeamIdOrSlugHandler,
  getTeamsTeamIdOrSlugLeaguesHandler,
  getTeamsTeamIdOrSlugMatchesHandler,
  getTeamsTeamIdOrSlugSeriesHandler,
  getTeamsTeamIdOrSlugTournamentsHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    getTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id_or_slug',
    getTeamsTeamIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id_or_slug/leagues',
    getTeamsTeamIdOrSlugLeaguesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id_or_slug/matches',
    getTeamsTeamIdOrSlugMatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id_or_slug/series',
    getTeamsTeamIdOrSlugSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_id_or_slug/tournaments',
    getTeamsTeamIdOrSlugTournamentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
