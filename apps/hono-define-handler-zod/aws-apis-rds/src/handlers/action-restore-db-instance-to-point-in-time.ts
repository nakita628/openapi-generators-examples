import { Hono } from 'hono'
import {
  getActionRestoreDBInstanceToPointInTimeHandler,
  postActionRestoreDBInstanceToPointInTimeHandler,
} from '../routes'

export const actionRestoreDbInstanceToPointInTimeHandler = new Hono()
  .get(
    '/#Action=RestoreDBInstanceToPointInTime',
    getActionRestoreDBInstanceToPointInTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreDBInstanceToPointInTime',
    postActionRestoreDBInstanceToPointInTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
