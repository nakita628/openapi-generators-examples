import { Hono } from 'hono'
import { getUsageDailySnapshotsHandler } from '../routes'

export const usageDailySnapshotsHandler = new Hono().get(
  '/usage_daily_snapshots',
  getUsageDailySnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
