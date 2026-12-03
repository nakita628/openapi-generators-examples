import { Hono } from 'hono'
import {
  getActionCreateDBClusterSnapshotHandler,
  postActionCreateDBClusterSnapshotHandler,
} from '../routes'

export const actionCreateDbClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=CreateDBClusterSnapshot',
    getActionCreateDBClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBClusterSnapshot',
    postActionCreateDBClusterSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
