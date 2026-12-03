import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LorDeckV1NewDeckDtoSchema } from '../components'

export const lorHandler = new Hono()
  .get('/lor/deck/v1/decks/me', (c) => { throw new Error('Not implemented') })
  .post('/lor/deck/v1/decks/me', tbValidator('json', LorDeckV1NewDeckDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/lor/inventory/v1/cards/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/lor/match/v1/matches/by-puuid/:puuid/ids',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lor/match/v1/matches/:matchId',
    tbValidator('param', Type.Object({ matchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lor/ranked/v1/leaderboards', (c) => { throw new Error('Not implemented') })
  .get('/lor/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
