import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const raritiesHandler = new Hono()
  .get('/rarities', (c) => { throw new Error('Not implemented') })
  .get('/rarities/:rarity', tbValidator('param', Type.Object({ rarity: Type.String() })), (c) => { throw new Error('Not implemented') })
