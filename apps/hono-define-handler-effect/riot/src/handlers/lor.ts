import { Hono } from 'hono'
import {
  getLorDeckV1DecksMeHandler,
  postLorDeckV1DecksMeHandler,
  getLorInventoryV1CardsMeHandler,
  getLorMatchV1MatchesByPuuidPuuidIdsHandler,
  getLorMatchV1MatchesMatchIdHandler,
  getLorRankedV1LeaderboardsHandler,
  getLorStatusV1PlatformDataHandler,
} from '../routes'

export const lorHandler = new Hono()
  .get(
    '/lor/deck/v1/decks/me',
    getLorDeckV1DecksMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lor/deck/v1/decks/me',
    postLorDeckV1DecksMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lor/inventory/v1/cards/me',
    getLorInventoryV1CardsMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lor/match/v1/matches/by-puuid/:puuid/ids',
    getLorMatchV1MatchesByPuuidPuuidIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lor/match/v1/matches/:matchId',
    getLorMatchV1MatchesMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lor/ranked/v1/leaderboards',
    getLorRankedV1LeaderboardsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lor/status/v1/platform-data',
    getLorStatusV1PlatformDataHandler(async (c) => { throw new Error('Not implemented') }),
  )
