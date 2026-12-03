import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LorDeckV1NewDeckDtoSchema } from '../components'

export const lorHandler = new Hono()
  .get('/lor/deck/v1/decks/me', (c) => { throw new Error('Not implemented') })
  .post('/lor/deck/v1/decks/me', sValidator('json', LorDeckV1NewDeckDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/lor/inventory/v1/cards/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/lor/match/v1/matches/by-puuid/:puuid/ids',
    sValidator('param', v.object({ puuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lor/match/v1/matches/:matchId',
    sValidator('param', v.object({ matchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lor/ranked/v1/leaderboards', (c) => { throw new Error('Not implemented') })
  .get('/lor/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
