import { Hono } from 'hono'
import { getActionCopySnapshotHandler, postActionCopySnapshotHandler } from '../routes'

export const actionCopySnapshotHandler = new Hono()
  .get(
    '/#Action=CopySnapshot',
    getActionCopySnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopySnapshot',
    postActionCopySnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
