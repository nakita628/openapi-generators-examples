import { Hono } from 'hono'
import {
  getActionCreateClusterSnapshotHandler,
  postActionCreateClusterSnapshotHandler,
} from '../routes'

export const actionCreateClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=CreateClusterSnapshot',
    getActionCreateClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateClusterSnapshot',
    postActionCreateClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
