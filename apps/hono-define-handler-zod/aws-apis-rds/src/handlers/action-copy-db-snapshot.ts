import { Hono } from 'hono'
import { getActionCopyDBSnapshotHandler, postActionCopyDBSnapshotHandler } from '../routes'

export const actionCopyDbSnapshotHandler = new Hono()
  .get(
    '/#Action=CopyDBSnapshot',
    getActionCopyDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopyDBSnapshot',
    postActionCopyDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
