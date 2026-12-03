import { Hono } from 'hono'
import {
  getActionDescribeSnapshotSchedulesHandler,
  postActionDescribeSnapshotSchedulesHandler,
} from '../routes'

export const actionDescribeSnapshotSchedulesHandler = new Hono()
  .get(
    '/#Action=DescribeSnapshotSchedules',
    getActionDescribeSnapshotSchedulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSnapshotSchedules',
    postActionDescribeSnapshotSchedulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
