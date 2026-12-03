import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const riotHandler = new Hono()
  .get(
    '/riot/account/v1/accounts/by-puuid/:puuid',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/accounts/by-riot-id/:gameName/:tagLine',
    tbValidator('param', Type.Object({ tagLine: Type.String(), gameName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/riot/account/v1/accounts/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/riot/account/v1/active-shards/by-game/:game/by-puuid/:puuid',
    tbValidator(
      'param',
      Type.Object({
        game: Type.Union([Type.Literal('val'), Type.Literal('lor'), Type.Literal('2xko')]),
        puuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/region/by-game/:game/by-puuid/:puuid',
    tbValidator(
      'param',
      Type.Object({
        puuid: Type.String(),
        game: Type.Union([Type.Literal('lol'), Type.Literal('tft')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
