import { Hono } from 'hono'
import { getVmBalloonStatsHandler } from '../routes'

export const vmBalloonStatsHandler = new Hono().get(
  '/vm.balloon-stats',
  getVmBalloonStatsHandler(async (c) => { throw new Error('Not implemented') }),
)
