import { Hono } from 'hono'
import {
  getActionBatchModifyClusterSnapshotsHandler,
  postActionBatchModifyClusterSnapshotsHandler,
} from '../routes'

export const actionBatchModifyClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=BatchModifyClusterSnapshots',
    getActionBatchModifyClusterSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchModifyClusterSnapshots',
    postActionBatchModifyClusterSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
