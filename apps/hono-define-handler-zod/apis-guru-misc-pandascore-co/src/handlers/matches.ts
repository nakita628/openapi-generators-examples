import { Hono } from 'hono'
import {
  getMatchesHandler,
  getMatchesPastHandler,
  getMatchesRunningHandler,
  getMatchesUpcomingHandler,
  getMatchesMatchIdOrSlugHandler,
  getMatchesMatchIdOrSlugOpponentsHandler,
} from '../routes'

export const matchesHandler = new Hono()
  .get(
    '/matches',
    getMatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/matches/past',
    getMatchesPastHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/matches/running',
    getMatchesRunningHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/matches/upcoming',
    getMatchesUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/matches/:match_id_or_slug',
    getMatchesMatchIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/matches/:match_id_or_slug/opponents',
    getMatchesMatchIdOrSlugOpponentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
