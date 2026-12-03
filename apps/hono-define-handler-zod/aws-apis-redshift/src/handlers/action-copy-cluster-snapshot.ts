import { Hono } from 'hono'
import {
  getActionCopyClusterSnapshotHandler,
  postActionCopyClusterSnapshotHandler,
} from '../routes'

export const actionCopyClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=CopyClusterSnapshot',
    getActionCopyClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopyClusterSnapshot',
    postActionCopyClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
