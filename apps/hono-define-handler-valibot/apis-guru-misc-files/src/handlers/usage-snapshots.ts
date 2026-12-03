import { Hono } from 'hono'
import { getUsageSnapshotsHandler } from '../routes'

export const usageSnapshotsHandler = new Hono().get(
  '/usage_snapshots',
  getUsageSnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
