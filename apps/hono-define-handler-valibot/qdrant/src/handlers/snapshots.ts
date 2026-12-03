import { Hono } from 'hono'
import {
  getSnapshotsHandler,
  postSnapshotsHandler,
  getSnapshotsSnapshotNameHandler,
  deleteSnapshotsSnapshotNameHandler,
} from '../routes'

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    getSnapshotsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snapshots',
    postSnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snapshots/:snapshot_name',
    getSnapshotsSnapshotNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snapshots/:snapshot_name',
    deleteSnapshotsSnapshotNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
