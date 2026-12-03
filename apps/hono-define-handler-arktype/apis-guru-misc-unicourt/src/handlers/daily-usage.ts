import { Hono } from 'hono'
import { getDailyUsageDateHandler } from '../routes'

export const dailyUsageHandler = new Hono().get(
  '/dailyUsage/:date',
  getDailyUsageDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
