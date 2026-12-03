import { Hono } from 'hono'
import {
  getRiotAccountV1AccountsByPuuidPuuidHandler,
  getRiotAccountV1AccountsByRiotIdGameNameTagLineHandler,
  getRiotAccountV1AccountsMeHandler,
  getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidHandler,
  getRiotAccountV1RegionByGameGameByPuuidPuuidHandler,
} from '../routes'

export const riotHandler = new Hono()
  .get(
    '/riot/account/v1/accounts/by-puuid/:puuid',
    getRiotAccountV1AccountsByPuuidPuuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/riot/account/v1/accounts/by-riot-id/:gameName/:tagLine',
    getRiotAccountV1AccountsByRiotIdGameNameTagLineHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/riot/account/v1/accounts/me',
    getRiotAccountV1AccountsMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/riot/account/v1/active-shards/by-game/:game/by-puuid/:puuid',
    getRiotAccountV1ActiveShardsByGameGameByPuuidPuuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/riot/account/v1/region/by-game/:game/by-puuid/:puuid',
    getRiotAccountV1RegionByGameGameByPuuidPuuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
