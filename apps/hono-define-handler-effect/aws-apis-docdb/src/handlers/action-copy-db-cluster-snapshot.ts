import { Hono } from 'hono'
import {
  getActionCopyDBClusterSnapshotHandler,
  postActionCopyDBClusterSnapshotHandler,
} from '../routes'

export const actionCopyDbClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=CopyDBClusterSnapshot',
    getActionCopyDBClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopyDBClusterSnapshot',
    postActionCopyDBClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
