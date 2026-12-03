import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const riotHandler = new Hono()
  .get(
    '/riot/account/v1/accounts/by-puuid/:puuid',
    sValidator('param', type({ puuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/accounts/by-riot-id/:gameName/:tagLine',
    sValidator('param', type({ tagLine: 'string', gameName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/riot/account/v1/accounts/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/riot/account/v1/active-shards/by-game/:game/by-puuid/:puuid',
    sValidator('param', type({ game: "'val' | 'lor' | '2xko'", puuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/region/by-game/:game/by-puuid/:puuid',
    sValidator('param', type({ puuid: 'string', game: "'lol' | 'tft'" })),
    (c) => { throw new Error('Not implemented') },
  )
