import { Hono } from 'hono'
import {
  getActionBatchDeleteClusterSnapshotsHandler,
  postActionBatchDeleteClusterSnapshotsHandler,
} from '../routes'

export const actionBatchDeleteClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=BatchDeleteClusterSnapshots',
    getActionBatchDeleteClusterSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchDeleteClusterSnapshots',
    postActionBatchDeleteClusterSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
