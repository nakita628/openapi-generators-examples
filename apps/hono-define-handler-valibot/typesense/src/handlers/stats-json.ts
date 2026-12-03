import { Hono } from 'hono'
import { getStatsJsonHandler } from '../routes'

export const statsJsonHandler = new Hono().get(
  '/stats.json',
  getStatsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
