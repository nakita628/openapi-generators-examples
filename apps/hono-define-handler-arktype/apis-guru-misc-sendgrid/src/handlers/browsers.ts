import { Hono } from 'hono'
import { getBrowsersStatsHandler } from '../routes'

export const browsersHandler = new Hono().get(
  '/browsers/stats',
  getBrowsersStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
