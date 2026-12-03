import { Hono } from 'hono'
import { getStatsTopHandler } from '../routes'

export const statsHandler = new Hono().get(
  '/stats/top',
  getStatsTopHandler(async (c) => { throw new Error('Not implemented') }),
)
