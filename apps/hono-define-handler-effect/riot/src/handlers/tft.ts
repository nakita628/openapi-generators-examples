import { Hono } from 'hono'
import {
  getTftLeagueV1ByPuuidPuuidHandler,
  getTftLeagueV1ChallengerHandler,
  getTftLeagueV1EntriesTierDivisionHandler,
  getTftLeagueV1GrandmasterHandler,
  getTftLeagueV1MasterHandler,
  getTftLeagueV1RatedLaddersQueueTopHandler,
  getTftMatchV1MatchesByPuuidPuuidIdsHandler,
  getTftMatchV1MatchesMatchIdHandler,
  getTftStatusV1PlatformDataHandler,
  getTftSummonerV1SummonersByPuuidEncryptedPUUIDHandler,
  getTftSummonerV1SummonersMeHandler,
} from '../routes'

export const tftHandler = new Hono()
  .get(
    '/tft/league/v1/by-puuid/:puuid',
    getTftLeagueV1ByPuuidPuuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/league/v1/challenger',
    getTftLeagueV1ChallengerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/league/v1/entries/:tier/:division',
    getTftLeagueV1EntriesTierDivisionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/league/v1/grandmaster',
    getTftLeagueV1GrandmasterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/league/v1/master',
    getTftLeagueV1MasterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/league/v1/rated-ladders/:queue/top',
    getTftLeagueV1RatedLaddersQueueTopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/match/v1/matches/by-puuid/:puuid/ids',
    getTftMatchV1MatchesByPuuidPuuidIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/match/v1/matches/:matchId',
    getTftMatchV1MatchesMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/status/v1/platform-data',
    getTftStatusV1PlatformDataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/summoner/v1/summoners/by-puuid/:encryptedPUUID',
    getTftSummonerV1SummonersByPuuidEncryptedPUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tft/summoner/v1/summoners/me',
    getTftSummonerV1SummonersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
