import { Hono } from 'hono'
import { getRemoteBandwidthSnapshotsHandler } from '../routes'

export const remoteBandwidthSnapshotsHandler = new Hono().get(
  '/remote_bandwidth_snapshots',
  getRemoteBandwidthSnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
