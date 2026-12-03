import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const raritiesHandler = new Hono()
  .get('/rarities', (c) => { throw new Error('Not implemented') })
  .get('/rarities/:rarity', sValidator('param', type({ rarity: 'string' })), (c) => { throw new Error('Not implemented') })
