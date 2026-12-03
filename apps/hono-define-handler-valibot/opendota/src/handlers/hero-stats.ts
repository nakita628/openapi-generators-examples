import { Hono } from 'hono'
import { getHeroStatsHandler } from '../routes'

export const heroStatsHandler = new Hono().get(
  '/heroStats',
  getHeroStatsHandler(async (c) => { throw new Error('Not implemented') }),
)
