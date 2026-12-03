import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const riotHandler = new Hono()
  .get(
    '/riot/account/v1/accounts/by-puuid/:puuid',
    sValidator('param', z.object({ puuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/accounts/by-riot-id/:gameName/:tagLine',
    sValidator('param', z.object({ tagLine: z.string(), gameName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/riot/account/v1/accounts/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/riot/account/v1/active-shards/by-game/:game/by-puuid/:puuid',
    sValidator('param', z.object({ game: z.enum(['val', 'lor', '2xko']), puuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/region/by-game/:game/by-puuid/:puuid',
    sValidator('param', z.object({ puuid: z.string(), game: z.enum(['lol', 'tft']) })),
    (c) => { throw new Error('Not implemented') },
  )
