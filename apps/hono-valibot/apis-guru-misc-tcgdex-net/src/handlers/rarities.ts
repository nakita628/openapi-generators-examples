import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const raritiesHandler = new Hono()
  .get('/rarities', (c) => { throw new Error('Not implemented') })
  .get('/rarities/:rarity', sValidator('param', v.object({ rarity: v.string() })), (c) => { throw new Error('Not implemented') })
