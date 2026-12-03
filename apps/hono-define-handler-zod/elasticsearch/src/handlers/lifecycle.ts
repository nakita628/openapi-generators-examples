import { Hono } from 'hono'
import { getLifecycleStatsHandler } from '../routes'

export const lifecycleHandler = new Hono().get(
  '/_lifecycle/stats',
  getLifecycleStatsHandler(async (c) => { throw new Error('Not implemented') }),
)
