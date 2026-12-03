import { Hono } from 'hono'
import {
  getActionRestoreTableFromClusterSnapshotHandler,
  postActionRestoreTableFromClusterSnapshotHandler,
} from '../routes'

export const actionRestoreTableFromClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreTableFromClusterSnapshot',
    getActionRestoreTableFromClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreTableFromClusterSnapshot',
    postActionRestoreTableFromClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
