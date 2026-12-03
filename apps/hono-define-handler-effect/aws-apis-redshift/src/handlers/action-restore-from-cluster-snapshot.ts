import { Hono } from 'hono'
import {
  getActionRestoreFromClusterSnapshotHandler,
  postActionRestoreFromClusterSnapshotHandler,
} from '../routes'

export const actionRestoreFromClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreFromClusterSnapshot',
    getActionRestoreFromClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreFromClusterSnapshot',
    postActionRestoreFromClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
