import { Hono } from 'hono'
import { getActionCreateSnapshotsHandler, postActionCreateSnapshotsHandler } from '../routes'

export const actionCreateSnapshotsHandler = new Hono()
  .get(
    '/#Action=CreateSnapshots',
    getActionCreateSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSnapshots',
    postActionCreateSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
