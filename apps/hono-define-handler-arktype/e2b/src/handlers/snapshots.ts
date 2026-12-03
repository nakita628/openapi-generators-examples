import { Hono } from 'hono'
import { getSnapshotsHandler } from '../routes'

export const snapshotsHandler = new Hono().get(
  '/snapshots',
  getSnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
