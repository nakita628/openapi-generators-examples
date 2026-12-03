import { Hono } from 'hono'
import {
  getSeriesHandler,
  getSeriesPastHandler,
  getSeriesRunningHandler,
  getSeriesUpcomingHandler,
  getSeriesSerieIdOrSlugHandler,
  getSeriesSerieIdOrSlugMatchesHandler,
  getSeriesSerieIdOrSlugMatchesPastHandler,
  getSeriesSerieIdOrSlugMatchesRunningHandler,
  getSeriesSerieIdOrSlugMatchesUpcomingHandler,
  getSeriesSerieIdOrSlugPlayersHandler,
  getSeriesSerieIdOrSlugTournamentsHandler,
} from '../routes'

export const seriesHandler = new Hono()
  .get(
    '/series',
    getSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/past',
    getSeriesPastHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/running',
    getSeriesRunningHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/upcoming',
    getSeriesUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:serie_id_or_slug',
    getSeriesSerieIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:serie_id_or_slug/matches',
    getSeriesSerieIdOrSlugMatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:serie_id_or_slug/matches/past',
    getSeriesSerieIdOrSlugMatchesPastHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:serie_id_or_slug/matches/running',
    getSeriesSerieIdOrSlugMatchesRunningHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:serie_id_or_slug/matches/upcoming',
    getSeriesSerieIdOrSlugMatchesUpcomingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:serie_id_or_slug/players',
    getSeriesSerieIdOrSlugPlayersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/series/:serie_id_or_slug/tournaments',
    getSeriesSerieIdOrSlugTournamentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
