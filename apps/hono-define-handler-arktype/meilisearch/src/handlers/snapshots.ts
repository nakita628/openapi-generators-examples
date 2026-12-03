import { Hono } from 'hono'
import { postSnapshotsHandler } from '../routes'

export const snapshotsHandler = new Hono().post(
  '/snapshots',
  postSnapshotsHandler(async (c) => { throw new Error('Not implemented') }),
)
