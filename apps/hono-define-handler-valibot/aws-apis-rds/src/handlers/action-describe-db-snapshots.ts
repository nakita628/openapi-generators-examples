import { Hono } from 'hono'
import {
  getActionDescribeDBSnapshotsHandler,
  postActionDescribeDBSnapshotsHandler,
} from '../routes'

export const actionDescribeDbSnapshotsHandler = new Hono()
  .get(
    '/#Action=DescribeDBSnapshots',
    getActionDescribeDBSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBSnapshots',
    postActionDescribeDBSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
