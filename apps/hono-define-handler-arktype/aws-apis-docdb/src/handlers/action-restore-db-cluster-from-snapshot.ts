import { Hono } from 'hono'
import {
  getActionRestoreDBClusterFromSnapshotHandler,
  postActionRestoreDBClusterFromSnapshotHandler,
} from '../routes'

export const actionRestoreDbClusterFromSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreDBClusterFromSnapshot',
    getActionRestoreDBClusterFromSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreDBClusterFromSnapshot',
    postActionRestoreDBClusterFromSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
