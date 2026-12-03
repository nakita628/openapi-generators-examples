import { Hono } from 'hono'
import { getRaritiesHandler, getRaritiesRarityHandler } from '../routes'

export const raritiesHandler = new Hono()
  .get(
    '/rarities',
    getRaritiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rarities/:rarity',
    getRaritiesRarityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
