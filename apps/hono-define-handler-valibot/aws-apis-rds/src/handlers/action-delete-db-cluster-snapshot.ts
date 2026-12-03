import { Hono } from 'hono'
import {
  getActionDeleteDBClusterSnapshotHandler,
  postActionDeleteDBClusterSnapshotHandler,
} from '../routes'

export const actionDeleteDbClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=DeleteDBClusterSnapshot',
    getActionDeleteDBClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBClusterSnapshot',
    postActionDeleteDBClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
