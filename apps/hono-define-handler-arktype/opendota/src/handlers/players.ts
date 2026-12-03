import { Hono } from 'hono'
import {
  getPlayersAccountIdHandler,
  getPlayersAccountIdWlHandler,
  getPlayersAccountIdRecentMatchesHandler,
  getPlayersAccountIdMatchesHandler,
  getPlayersAccountIdHeroesHandler,
  getPlayersAccountIdPeersHandler,
  getPlayersAccountIdProsHandler,
  getPlayersAccountIdTotalsHandler,
  getPlayersAccountIdCountsHandler,
  getPlayersAccountIdHistogramsFieldHandler,
  getPlayersAccountIdWardmapHandler,
  getPlayersAccountIdWordcloudHandler,
  getPlayersAccountIdRatingsHandler,
  getPlayersAccountIdRankingsHandler,
  postPlayersAccountIdRefreshHandler,
} from '../routes'

export const playersHandler = new Hono()
  .get(
    '/players/:account_id',
    getPlayersAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/wl',
    getPlayersAccountIdWlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/recentMatches',
    getPlayersAccountIdRecentMatchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/matches',
    getPlayersAccountIdMatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/heroes',
    getPlayersAccountIdHeroesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/peers',
    getPlayersAccountIdPeersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/pros',
    getPlayersAccountIdProsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/totals',
    getPlayersAccountIdTotalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/counts',
    getPlayersAccountIdCountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/histograms/:field',
    getPlayersAccountIdHistogramsFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/wardmap',
    getPlayersAccountIdWardmapHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/wordcloud',
    getPlayersAccountIdWordcloudHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/ratings',
    getPlayersAccountIdRatingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/players/:account_id/rankings',
    getPlayersAccountIdRankingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/players/:account_id/refresh',
    postPlayersAccountIdRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
