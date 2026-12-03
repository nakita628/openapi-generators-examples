import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const riotHandler = new Hono()
  .get(
    '/riot/account/v1/accounts/by-puuid/:puuid',
    sValidator('param', v.object({ puuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/accounts/by-riot-id/:gameName/:tagLine',
    sValidator('param', v.object({ tagLine: v.string(), gameName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/riot/account/v1/accounts/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/riot/account/v1/active-shards/by-game/:game/by-puuid/:puuid',
    sValidator('param', v.object({ game: v.picklist(['val', 'lor', '2xko']), puuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/region/by-game/:game/by-puuid/:puuid',
    sValidator('param', v.object({ puuid: v.string(), game: v.picklist(['lol', 'tft']) })),
    (c) => { throw new Error('Not implemented') },
  )
