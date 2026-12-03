import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const raritiesHandler = new Hono()
  .get('/rarities', (c) => { throw new Error('Not implemented') })
  .get('/rarities/:rarity', sValidator('param', z.object({ rarity: z.string() })), (c) => { throw new Error('Not implemented') })
