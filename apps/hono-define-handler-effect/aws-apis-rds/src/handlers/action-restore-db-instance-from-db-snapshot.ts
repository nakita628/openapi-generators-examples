import { Hono } from 'hono'
import {
  getActionRestoreDBInstanceFromDBSnapshotHandler,
  postActionRestoreDBInstanceFromDBSnapshotHandler,
} from '../routes'

export const actionRestoreDbInstanceFromDbSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreDBInstanceFromDBSnapshot',
    getActionRestoreDBInstanceFromDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreDBInstanceFromDBSnapshot',
    postActionRestoreDBInstanceFromDBSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
