import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const riotHandler = new Hono()
  .get(
    '/riot/account/v1/accounts/by-puuid/:puuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/accounts/by-riot-id/:gameName/:tagLine',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tagLine: Schema.String, gameName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/riot/account/v1/accounts/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/riot/account/v1/active-shards/by-game/:game/by-puuid/:puuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ game: Schema.Literals(['val', 'lor', '2xko']), puuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/region/by-game/:game/by-puuid/:puuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ puuid: Schema.String, game: Schema.Literals(['lol', 'tft']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
