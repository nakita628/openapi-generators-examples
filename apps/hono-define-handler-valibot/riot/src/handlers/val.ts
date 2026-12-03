import { Hono } from 'hono'
import {
  getValMatchConsoleV1MatchesMatchIdHandler,
  getValMatchConsoleV1MatchlistsByPuuidPuuidHandler,
  getValMatchConsoleV1RecentMatchesByQueueQueueHandler,
  getValConsoleRankedV1LeaderboardsByActActIdHandler,
  getValContentV1ContentsHandler,
  getValMatchV1MatchesMatchIdHandler,
  getValMatchV1MatchlistsByPuuidPuuidHandler,
  getValMatchV1RecentMatchesByQueueQueueHandler,
  getValRankedV1LeaderboardsByActActIdHandler,
  getValStatusV1PlatformDataHandler,
} from '../routes'

export const valHandler = new Hono()
  .get(
    '/val/match/console/v1/matches/:matchId',
    getValMatchConsoleV1MatchesMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/match/console/v1/matchlists/by-puuid/:puuid',
    getValMatchConsoleV1MatchlistsByPuuidPuuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/match/console/v1/recent-matches/by-queue/:queue',
    getValMatchConsoleV1RecentMatchesByQueueQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/console/ranked/v1/leaderboards/by-act/:actId',
    getValConsoleRankedV1LeaderboardsByActActIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/content/v1/contents',
    getValContentV1ContentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/match/v1/matches/:matchId',
    getValMatchV1MatchesMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/match/v1/matchlists/by-puuid/:puuid',
    getValMatchV1MatchlistsByPuuidPuuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/match/v1/recent-matches/by-queue/:queue',
    getValMatchV1RecentMatchesByQueueQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/ranked/v1/leaderboards/by-act/:actId',
    getValRankedV1LeaderboardsByActActIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/val/status/v1/platform-data',
    getValStatusV1PlatformDataHandler(async (c) => { throw new Error('Not implemented') }),
  )
