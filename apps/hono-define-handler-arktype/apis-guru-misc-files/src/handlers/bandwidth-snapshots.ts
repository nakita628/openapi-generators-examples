import { Hono } from 'hono'
import { getBandwidthSnapshotsHandler } from '../routes'

export const bandwidthSnapshotsHandler = new Hono().get(
  '/bandwidth_snapshots',
  getBandwidthSnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
