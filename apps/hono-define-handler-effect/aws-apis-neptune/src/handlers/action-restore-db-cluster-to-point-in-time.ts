import { Hono } from 'hono'
import {
  getActionRestoreDBClusterToPointInTimeHandler,
  postActionRestoreDBClusterToPointInTimeHandler,
} from '../routes'

export const actionRestoreDbClusterToPointInTimeHandler = new Hono()
  .get(
    '/#Action=RestoreDBClusterToPointInTime',
    getActionRestoreDBClusterToPointInTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreDBClusterToPointInTime',
    postActionRestoreDBClusterToPointInTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
