import { Hono } from 'hono'
import {
  getActionModifyClusterSnapshotHandler,
  postActionModifyClusterSnapshotHandler,
} from '../routes'

export const actionModifyClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=ModifyClusterSnapshot',
    getActionModifyClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyClusterSnapshot',
    postActionModifyClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
