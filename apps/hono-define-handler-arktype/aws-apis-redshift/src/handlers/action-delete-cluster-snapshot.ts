import { Hono } from 'hono'
import {
  getActionDeleteClusterSnapshotHandler,
  postActionDeleteClusterSnapshotHandler,
} from '../routes'

export const actionDeleteClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=DeleteClusterSnapshot',
    getActionDeleteClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteClusterSnapshot',
    postActionDeleteClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
